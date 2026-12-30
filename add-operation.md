## Adding a New Operation

1. Run the following command in your terminal, <strong>replacing MyAwesomeItem</strong> with the desired name for your new operation. 
<br>
The name should be in <strong>PascalCase</strong> (also known as UpperCamelCase):
<br>
<code>yarn new-operation MyAwesomeItem</code>

This command will create a boilerplate folder and files in `src/allowlist/operations`. The generated files include:

    - A types file, which defines the types required for the new operation.
    - An operation file, which contains the implementation of the new operation.
    - A test file, which includes test cases for the new operation.

The script will automatically add the new operation to the `enum AllowlistOperationCode`.

The script will also add the new operation to the `class AllowlistCreator`.

Register the new code manually in three exhaustive maps before building:

- In `src/allowlist/operation-removers/operation-remover.ts`, add a `MODIFIERS` entry that handles removal of the entities your operation references.
- In `src/utils/allowlist-operation-code.utils.ts`, set the operation type in `ALLOWLIST_OPERATION_CODE_TO_TYPE` and add a title and description in `ALLOWLIST_CODE_DESCRIPTIONS`.

Run `npm run build` to check for missing registrations.

After running the `yarn new-operation` command, you can start implementing your new operation by modifying the generated files. 
<br>
Make sure to write appropriate test cases in the test file to ensure the correct functioning of your operation.