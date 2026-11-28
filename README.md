# TabLocker

An extension that allows you to store and restore named chrome windows/tabs.

## The Problem

I open a lot of tabs and even windows, but it gets very cluttered. The way that chrome organizes your history does not help either. I am trying to find a way to organize the tabs I open. While also being able to access specific windows whenever I need.

## How It Works
It first asks the user for a name for the snap shot. Then it takes all the open tabs at the time, and attaches them to the snapshot. It then stores the snapshot to a list. Which can allow it to called upo, to restore all the tabs it contains.

![System diagram](src/TabLocker(.drawio.png)

## Tech Stack

- **Language:** JavaScript, Html, and CSS.
- **Libraries:** Chrome Extension API Reference
- **External tools:** Chrome API's

## Setup

1. Clone repo to local machine - git clone https://github.com/you/TabLocker

2. Go to chrome://extensions/

3. Turn on developer mode(keep it on at all times)

4. Select Load unpacked on the top left, and open the TabLocker folder 

5. Access pop up in the extension section of chrome 

## Usage

1. Type in the name for your snap shot and submit 

2. Snapshot should be visible on list, click name to highlight wanted snapshot 

3. Restore - Once snapshot is highlighted, find "restore" button and click to open all tabs in snapshot on current window

3. Delete - Once snapshot is highlighted, find "remove" button and click to remove snapshot from list.

4. click anywhere on window to close pop up

## Roadmap

- [ ] Delete snapshots from the list 
- [ ] Restore and Delete colored GUIs
- [ ] Pinning 3 snapshots to the top of the list

## Author

Temidayo Deji, https://github.com/temiD-0.
