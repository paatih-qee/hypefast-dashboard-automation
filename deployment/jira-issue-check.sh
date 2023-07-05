#!/usr/bin/env bash
set -x

if [[ $JIRA_ISSUE_KEY != "" ]]; then echo "Issue key provided"; else echo "Please provide ISSUE_KEY" && exit 1; fi

ISSUE_EXIST=$(curl -s -o /dev/null -w "%{http_code}" -X GET -H "Accept: application/json" --user "$JIRA_USER_EMAIL:$JIRA_API_TOKEN" "https://hypefast-it.atlassian.net/rest/api/3/issue/$JIRA_ISSUE_KEY") 
if [[ $ISSUE_EXIST -ne 200 ]]; then echo "ISSUE $JIRA_ISSUE_KEY does not exist" && exit 1; else echo "ISSUE $JIRA_ISSUE_KEY does exist. Continue."; fi
