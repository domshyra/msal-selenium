#!/bin/bash

# Check if .env.local file exists
if [ ! -f .env.local ]; then
  echo ".env.local file not found!"
  exit 1
fi

# Load the environment variables from .env.local
source .env.local

# Debug: Print loaded variables
echo "Loaded backend_storage_account_name: $backend_storage_account_name"
echo "Loaded backend_container_name: $backend_container_name"

# Read each line in the .env.local file
while IFS= read -r line || [ -n "$line" ]; do
  # Skip empty lines and comments
  if [[ -z "$line" || "$line" == \#* ]]; then
    continue
  fi

  # Extract the variable name and value
  IFS='=' read -r var_name var_value <<< "$line"

  # Remove surrounding quotes from the value, if present
  var_value=$(echo $var_value | sed 's/^"//;s/"$//')

  # Export the variable with TF_VAR_ prefix
  export TF_VAR_$var_name=$var_value
  echo "Exported $var_name as TF_VAR_$var_name"
done < .env.local

# Debug: Check if required variables are set
if [ -z "$backend_storage_account_name" ] || [ -z "$backend_container_name" ]; then
  echo "Error: Required environment variables are not set."
  exit 1
fi
