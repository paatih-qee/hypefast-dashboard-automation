#!/usr/bin/env bash
set -x

case $CURRENT_TEST in
  smoke_test)
    if [[ $BITBUCKET_EXIT_CODE -eq 0 && $CURRENT_STATE == "test_running" ]]; then
      echo "Test still running. No transition."
    elif [[ $BITBUCKET_EXIT_CODE -eq 0 && $CURRENT_STATE == "test_end" ]]; then
      export JIRA_TRANSITION_NAME=$JIRA_SUCCESS_TRANSITION_SMOKE_TEST
    else
      export JIRA_TRANSITION_NAME=$JIRA_FAIL_TRANSITION_SMOKE_TEST
    fi
    ;;
  sanity_test)
    if [[ $BITBUCKET_EXIT_CODE -eq 0 && $CURRENT_STATE == "test_running" ]]; then
      echo "Test still running. No transition."
    elif [[ $BITBUCKET_EXIT_CODE -eq 0 && $CURRENT_STATE == "test_end" ]]; then
      export JIRA_TRANSITION_NAME=$JIRA_SUCCESS_TRANSITION_SANITY_TEST
    else
      export JIRA_TRANSITION_NAME=$JIRA_FAIL_TRANSITION_SANITY_TEST
    fi
    ;;
esac
