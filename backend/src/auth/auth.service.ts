import {
  BadRequestException,
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { loginSchema, registerSchema } from '../validators/authValidator';

type SafeUser = {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  private removePasswordHash(user: {
    id: number;
    name: string;
    email: string;
    role: string;
    createdAt: Date;
    updatedAt: Date;
  }): SafeUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  private async signToken(user: SafeUser) {
    return this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });
  }

  async register(body: unknown) {
    try {
      const validation = registerSchema.safeParse(body);

      if (!validation.success) {
        throw new BadRequestException({
          message: 'Invalid registration data.',
          errors: validation.error.flatten().fieldErrors,
        });
      }

      const { name, email, password } = validation.data;

      const existingUser = await this.prisma.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        throw new ConflictException({
          message: 'A user with this email already exists.',
        });
      }

      const passwordHash = await bcrypt.hash(password, 10);

      const user = await this.prisma.user.create({
        data: {
          name,
          email,
          passwordHash,
          role: 'user',
        },
      });

      const safeUser = this.removePasswordHash(user);
      const accessToken = await this.signToken(safeUser);

      return {
        message: 'User registered successfully.',
        data: {
          user: safeUser,
          accessToken,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException({
        message: 'Failed to register user.',
      });
    }
  }

  async login(body: unknown) {
    try {
      const validation = loginSchema.safeParse(body);

      if (!validation.success) {
        throw new BadRequestException({
          message: 'Invalid login data.',
          errors: validation.error.flatten().fieldErrors,
        });
      }

      const { email, password } = validation.data;

      const user = await this.prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        throw new UnauthorizedException({
          message: 'Invalid email or password.',
        });
      }

      const passwordMatches = await bcrypt.compare(password, user.passwordHash);

      if (!passwordMatches) {
        throw new UnauthorizedException({
          message: 'Invalid email or password.',
        });
      }

      const safeUser = this.removePasswordHash(user);
      const accessToken = await this.signToken(safeUser);

      return {
        message: 'User logged in successfully.',
        data: {
          user: safeUser,
          accessToken,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException({
        message: 'Failed to login user.',
      });
    }
  }
}
