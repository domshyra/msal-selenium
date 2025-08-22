#!/bin/bash

# Load Terraform variables and plan changes
source plan.sh && echo "Terraform plan created successfully."
if [ $? -ne 0 ]; then
  echo "Terraform plan failed."
  exit 1
fi
terraform apply tfplan && echo "Terraform apply executed successfully."
