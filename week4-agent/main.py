import os
from dotenv import load_dotenv
# from langchain_openai import ChatOpenAI
from callbacks import ToolTimestampLogger
from langchain.agents import create_agent
from langchain_google_genai import ChatGoogleGenerativeAI
from typing import Annotated
from typing_extensions import TypedDict
from tools import web_search, read_local_file
from langgraph.checkpoint.memory import MemorySaver

load_dotenv()


# llm = ChatOpenAI(
#     base_url="https://openrouter.ai/api/v1",
#     api_key=os.getenv("OPENROUTER_API_KEY"),
#     model="google/gemma-4-31b-it:free",
# )

llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    google_api_key=os.getenv("GOOGLE_API_KEY"),
)

tools = [web_search, read_local_file]

memory = MemorySaver()
logger = ToolTimestampLogger()

agent = create_agent(
    model=llm,
    tools=tools,
    system_prompt="""
    You are a research agent.

    There is a local file named knowledge.txt in the project directory.
    Whenever the user's question might be answered from this file,
    read it before searching the web.
    Only use web_search if the answer cannot be found in the file.
    """,
    checkpointer=memory
)

if __name__ == "__main__":

    config = {
        "callbacks": [logger],
        "configurable": {
            "thread_id": "week4-demo"
        }
    }

    print("Research Agent Ready!")
    print("Type 'exit' to quit.\n")

    while True:
        question = input("You: ")
        if question.lower() == "exit":
            break

        try:
            response = agent.invoke(
                {
                    "messages": [
                        {
                            "role": "user",
                            "content": question
                        }
                    ]
                },
                config=config
            )
            content = response["messages"][-1].content

            if isinstance(content, list):
                text = "\n".join(
                    block["text"]
                    for block in content
                    if block.get("type") == "text"
                )
            else:
                text = content

            print("\nAgent:", text)

        except Exception as e:
            print(f"\nError: {e}")
        