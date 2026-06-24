import os
import subprocess
from backend.app.utils.logger import logger

def execute_jarvis_command(command: str) -> str:
    """Execute local system actions based on vocal or typed input commands."""
    cmd_clean = command.strip().lower()
    logger.info(f"Jarvis executing system check for: '{cmd_clean}'")

    if "open chrome" in cmd_clean:
        try:
            os.system("start chrome")
            return "Opening Google Chrome."
        except Exception as e:
            logger.error(f"Failed to open Chrome: {str(e)}")
            return "I encountered an error trying to launch Chrome."

    elif "open vs code" in cmd_clean or "open vscode" in cmd_clean:
        try:
            os.system("code")
            return "Opening Visual Studio Code."
        except Exception as e:
            logger.error(f"Failed to open VS Code: {str(e)}")
            return "I encountered an error trying to launch VS Code."

    elif "create folder" in cmd_clean:
        if "named" in cmd_clean:
            folder_name = cmd_clean.split("named")[-1].strip()
        else:
            parts = cmd_clean.split("folder")
            folder_name = parts[-1].strip() if len(parts) > 1 else "new_folder"
        
        if folder_name:
            try:
                os.makedirs(folder_name, exist_ok=True)
                return f"Folder '{folder_name}' created successfully."
            except Exception as e:
                logger.error(f"Folder creation failed: {str(e)}")
                return f"Could not create folder '{folder_name}': {str(e)}"
        else:
            return "Folder name was not specified."

    elif "delete file" in cmd_clean:
        if "file" in cmd_clean:
            file_name = cmd_clean.split("file")[-1].strip()
        else:
            file_name = cmd_clean.replace("delete", "").strip()
            
        if file_name:
            try:
                if os.path.exists(file_name):
                    os.remove(file_name)
                    return f"File '{file_name}' deleted successfully."
                else:
                    return f"File '{file_name}' not found."
            except Exception as e:
                logger.error(f"File deletion failed: {str(e)}")
                return f"Error deleting file: {str(e)}"
        else:
            return "File name was not specified."

    # Standard conversational fallbacks
    elif "hello" in cmd_clean or "hi jarvis" in cmd_clean:
        return "Hello Kushal! System stands fully active. How can I assist you today?"
    elif "who are you" in cmd_clean:
        return "I am J.A.R.V.I.S., your virtual assistant, fully loaded with OS and automation controls."
    elif "time" in cmd_clean:
        from datetime import datetime
        return f"Current time is {datetime.now().strftime('%I:%M %p')}."
    
    return "Command received, but no specific system triggers matched. I'll add this to my log."
