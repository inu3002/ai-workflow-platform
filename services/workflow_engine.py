class WorkflowEngine:

    @staticmethod
    async def execute_workflow(steps, input_text):

        output = input_text

        for step in steps:
            output += f"\nExecuted: {step['type']}"

        return output