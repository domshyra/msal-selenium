#!/bin/bash

# Load Terraform variables and plan changes
source init.sh &&
terraform plan -out=tfplan && echo "Terraform plan created successfully."
if [ $? -ne 0 ]; then
  echo "Terraform plan failed."
  exit 1
fi
