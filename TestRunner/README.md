# Test Runner

## Setup

To run the Test Runner, you need to create an `appsettings.Development.json` file in the project directory. This file contains configuration settings required for the application to run in a development environment.

### Options in `appsettings.Development.json`

The `appsettings.Development.json` file supports several options that control the behavior of the Test Runner. These options are defined in the `appsettings.json` file, which you can use as a reference for creating your `appsettings.Development.json`.

### Understanding the Flags

To understand what each flag in the `appsettings.Development.json` file does, refer to the `Program.cs` file. The `Program.cs` file contains logic that reads these settings and applies them to configure the application.

### Steps to Create `appsettings.Development.json`

1. Copy the `appsettings.json` file to a new file named `appsettings.Development.json`.
2. Modify the settings in `appsettings.Development.json` as needed for your development environment.

### Example

Here are some flags for debugging your token fetching process.

`ShowCurl` will display the curl command used to fetch the token, and `ShowMsalSession` will show the MSAL session details.

`ShowMsalSession` will display the MSAL session details (`MsalSession.cs`), which can help in debugging issues related to authentication

```json
"Debugging": {
    "ShowCurl": "true",
    "ShowMsalSession": "true"
}
```
