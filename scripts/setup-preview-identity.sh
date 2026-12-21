#!/usr/bin/env bash
set -euo pipefail

# One-time, project-owner setup. No service account keys are created.
PROJECT="sheer-health"
EXPECTED_PROJECT_NUMBER="172612524559"
POOL="sheer-gh-preview-oidc"
PROVIDER="github-seo-preview"
SA_ID="sheer-preview-deployer"
SA="${SA_ID}@${PROJECT}.iam.gserviceaccount.com"
REPO_ID="1363873962"
OWNER_ID="201351459"
BRANCH="refs/heads/seo/physician-credentials-local-bengaluru"
WORKFLOW="Aledsledge/sheerhealth-frontend/.github/workflows/seo-preview.yml@${BRANCH}"
CONDITION="assertion.repository_id == '${REPO_ID}' && assertion.repository_owner_id == '${OWNER_ID}' && assertion.ref == '${BRANCH}' && assertion.workflow_ref == '${WORKFLOW}' && assertion.event_name == 'push'"
MAPPING="google.subject=assertion.sub,attribute.repository_id=assertion.repository_id,attribute.repository_owner_id=assertion.repository_owner_id,attribute.ref=assertion.ref,attribute.workflow_ref=assertion.workflow_ref,attribute.event_name=assertion.event_name"
ACTUAL_PROJECT_NUMBER="$(gcloud projects describe "$PROJECT" --format='value(projectNumber)')"
[[ "$ACTUAL_PROJECT_NUMBER" == "$EXPECTED_PROJECT_NUMBER" ]] || { echo "Unexpected project number; stopping."; exit 1; }

cat <<'NOTICE'
This configures a dedicated keyless deploy identity for the Sheer Health preview workflow.
It grants Firebase Hosting Admin and API Keys Viewer on the sheer-health project.
Hosting Admin can technically also change live Hosting; the GitHub workflow is restricted
to the exact repository, review branch and workflow file, and only deploys seo-review.
No database, Firebase Auth admin, Owner/Editor, DNS, payment or service-account key access
will be granted, and this script does not deploy anything.
NOTICE
read -r -p "Type ENABLE to authorize the one-time setup: " confirm
[[ "$confirm" == "ENABLE" ]] || { echo "No changes made."; exit 1; }

gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com --project="$PROJECT" --quiet

if ! gcloud iam service-accounts describe "$SA" --project="$PROJECT" >/dev/null 2>&1; then
  gcloud iam service-accounts create "$SA_ID" --project="$PROJECT" --display-name="Sheer Health GitHub preview deployments"
fi
if ! gcloud iam workload-identity-pools describe "$POOL" --location=global --project="$PROJECT" >/dev/null 2>&1; then
  gcloud iam workload-identity-pools create "$POOL" --location=global --project="$PROJECT" --display-name="Sheer Health preview GitHub"
fi
if gcloud iam workload-identity-pools providers describe "$PROVIDER" --workload-identity-pool="$POOL" --location=global --project="$PROJECT" >/dev/null 2>&1; then
  EXISTING_CONDITION="$(gcloud iam workload-identity-pools providers describe "$PROVIDER" --workload-identity-pool="$POOL" --location=global --project="$PROJECT" --format='value(attributeCondition)')"
  EXISTING_ISSUER="$(gcloud iam workload-identity-pools providers describe "$PROVIDER" --workload-identity-pool="$POOL" --location=global --project="$PROJECT" --format='value(oidc.issuerUri)')"
  [[ "$EXISTING_CONDITION" == "$CONDITION" && "$EXISTING_ISSUER" == "https://token.actions.githubusercontent.com" ]] || { echo "Existing provider does not match expected restricted settings. Stop and review IAM."; exit 1; }
else
  gcloud iam workload-identity-pools providers create-oidc "$PROVIDER" --project="$PROJECT" --location=global --workload-identity-pool="$POOL" --display-name="Sheer SEO preview GitHub" --issuer-uri="https://token.actions.githubusercontent.com" --attribute-mapping="$MAPPING" --attribute-condition="$CONDITION"
fi

gcloud iam service-accounts add-iam-policy-binding "$SA" --project="$PROJECT" --role="roles/iam.workloadIdentityUser" --member="principalSet://iam.googleapis.com/projects/${EXPECTED_PROJECT_NUMBER}/locations/global/workloadIdentityPools/${POOL}/attribute.repository_id/${REPO_ID}" --condition=None --quiet
for role in roles/firebasehosting.admin roles/serviceusage.apiKeysViewer; do
  gcloud projects add-iam-policy-binding "$PROJECT" --member="serviceAccount:$SA" --role="$role" --condition=None --quiet
done

echo "PREVIEW IDENTITY READY. IAM permissions can take several minutes to propagate. No deployment or production change was made."
