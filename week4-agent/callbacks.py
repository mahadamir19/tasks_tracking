import logging
from datetime import datetime, timezone
from langchain_core.callbacks import BaseCallbackHandler

# Configure logging
logging.basicConfig(
    filename="log.txt",
    level=logging.INFO,
    format="%(message)s",
    filemode="a"  # Append mode (default)
)

class ToolTimestampLogger(BaseCallbackHandler):
    def on_tool_start(self, serialized: dict, input_str: str, **kwargs) -> None:
        tool_name = serialized.get("name", "Unknown Tool")
        timestamp = datetime.now(timezone.utc).isoformat()

        log_message = (
            f"[HOOK TRIGGERED] Tool '{tool_name}' "
            f"invoked at {timestamp}"
        )

        logging.info(log_message)