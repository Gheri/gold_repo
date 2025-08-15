/** 
# Distributed Systems

## Background
A major part of the Outreach platform is centered around syncing in
emails from external providers. In this problem, we are going to build
a worker to retrieve the content of messages.

## Setup

### Problem Prompt
We need to sync the content of messages in to the Outreach platform.

Out in the world, there is a worker group that we don't control. That
worker group reaches out to email providers, and asks if a new email is
available for syncing. When there are new emails, that worker group
writes a new row to the Messages table with a GUID and a NULL content.
Our worker is responsible for getting the GUIDs of NULL content
Messages rows, retrieving their content, and writing that content back to the
database.

Let's start with a single, polling worker that runs in a loop. As a
first step, let's get that worker checking the Messages table for
messages without a content, leverage the helper method to retrieve that
content, and write it back to the Messages table.

### Database
There is a single database that we control. Presently, that database
has a single table, Messages, with two columns:

TABLE Messages
  guid STRING
  content TEXT

### Helper Methods
def get_content(guids) => TEXT of email content
def exec_sql(query) => results

### Additional notes
* Don't worry about precise syntax, please use pseudo-code.
* We're working this problem together! Questions and conversation
  around implementation are welcome and encouraged. The better I can
  understand your thought process, the better data I'll have to report.


# Day 0
# 1M messages, 10 worker
# Few records

# Offset and limit
# Cursor

healthcheck {
  ping on Database
  lastheartBeatTimeStamp
}


### Initial code
loop do
  startTime
  # Add worker logic here
 
  # GET the guids for NULL
  # paginations
  # count for messages with null --> 10K
  # threads
  # 1-1000
  # 1001-2000
  # jobs FETCHTIMESTAMP
  let guidsWithNullContent = "SELECT guid from Messages where Content = NULL AND FETCHAT = NULL AND FETCHAT too old;
  log errors
  lastheart
 
  # GET the content
  let guidsWithContent = get_content(guids); // this would return guid and content;
 
  # INSERT content into messages
  for(let i = 0; i<guidsWithContent.length; i++) {
    let curr = guidsWithContent;
    let records = "UPDATE SET content =  curr.content Where guid = curr.guid";
    if(records.length == 0) {
      // retry for tranient errors (random jitter)
      // dump Guid to error topic
    }
  }

  wait for all groups to complete
  endTime
 
end

INCR, luascript
{
  "1epcoh second": "", TTL = 5 seconds
  ""
}

*/