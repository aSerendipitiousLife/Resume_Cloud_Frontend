# Resume Cloud Frontend

Frontend website for the Azure cloud resume project.

## What This Repo Contains

```text
site/       Static HTML/CSS/JavaScript resume website
.github/    GitHub Actions workflow for frontend deployment
```

## CI/CD

On pushes to `main`, GitHub Actions logs in to Azure using OpenID Connect, uploads the contents of `site/` to the Azure Storage static website container, and purges the Azure Front Door endpoint cache.

No Azure credentials are committed to this repository.

Required GitHub Actions secrets:

```text
AZURE_CLIENT_ID
AZURE_TENANT_ID
AZURE_SUBSCRIPTION_ID
```
