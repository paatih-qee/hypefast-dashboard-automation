#!/usr/bin/env bash
set -x

case $CURRENT_TEST in
  smoke_test)
    if [[ $BITBUCKET_EXIT_CODE -eq 0 && $CURRENT_STATE == "test_running" ]]; then
      echo "Test still running. No transition."
    elif [[ $BITBUCKET_EXIT_CODE -eq 0 && $CURRENT_STATE == "test_end" ]]; then
      export JIRA_TRANSITION_NAME=$JIRA_SUCCESS_TRANSITION_SMOKE_TEST
      # must be removed when manual checking is not needed anymore
      curl -X POST -H "Content-Type: application/json" \
        -d "{\"text\": \"Smoke Test Success. Please continue to do manual checking! \"}" \
        "https://chat.googleapis.com/v1/spaces/$GCHAT_SPACE_ID/messages?key=$GCHAT_DEPLOYMENT_KEY&token=$GCHAT_DEPLOYMENT_TOKEN&messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD&threadKey=$JIRA_ISSUE_KEY" 
    else
      export JIRA_TRANSITION_NAME=$JIRA_FAIL_TRANSITION_SMOKE_TEST
    fi
    ;;
  sanity_test)
    if [[ $BITBUCKET_EXIT_CODE -eq 0 && $CURRENT_STATE == "test_running" ]]; then
      echo "Test still running. No transition."
    elif [[ $BITBUCKET_EXIT_CODE -eq 0 && $CURRENT_STATE == "test_end" ]]; then
      export JIRA_TRANSITION_NAME=$JIRA_SUCCESS_TRANSITION_SANITY_TEST
      # must be removed when manual checking is not needed anymore
      curl -X POST -H "Content-Type: application/json" \
        -d "{\"text\": \"Sanity Test Success. Please continue to do manual checking! \"}" \
        "https://chat.googleapis.com/v1/spaces/$GCHAT_SPACE_ID/messages?key=$GCHAT_DEPLOYMENT_KEY&token=$GCHAT_DEPLOYMENT_TOKEN&messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD&threadKey=$JIRA_ISSUE_KEY" 
    else
      export JIRA_TRANSITION_NAME=$JIRA_FAIL_TRANSITION_SANITY_TEST
    fi
    ;;
esac
