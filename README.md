# Advent Calendar for My Best Friend

A personal advent calendar website, made as a gift. It is designed for desktop computers only and does not need to support phones or tablets.

## Overview

The website is a single page. When it opens, the visitor sees a title screen. Scrolling down moves the view down the page and reveals a small house, which is the advent calendar itself. Each day of December, one window or door of the house can be opened to reveal a picture that contains a note.

## Opening screen

- The whole page has a light baby-blue background.
- Snow falls continuously over the background. It is small snowflakes.
- Strings of fairy lights hang along the sides of the screen.
- The title "Advent calendar for my best friend" is shown near the top, with the line "with love, Eliana" below it.
- The roof of a small house is visible below the title, with a chimney and a small string of lights along it. This roof belongs to the house revealed further down.

## Scrolling

When the visitor scrolls down, the view moves downward as if the camera is sliding down the page. The title screen moves out of view, and the rest of the house appears under the roof. The background, the falling snow and the fairy lights continue to be present throughout, so the page feels like one continuous scene.

## The house

The house is the advent calendar. It is a cute, small, hand-drawn style house standing on snowy ground, with a snowman beside it.

- The house has 24 openable parts: 23 windows and 1 door.
- The windows and the door are each numbered from 1 to 24. The door is number 24, which is Christmas Eve.
- The windows differ slightly in shape and size, to give the house a charming, uneven look.
- The scene is drawn in a simple, sketch-like style with white lines on the blue background and warm yellow fairy lights.

## How the calendar works

- Each window or door can be opened only on its matching day of December. For example, window 5 can be opened on 5 December, and the door can be opened on 24 December.
- Before its day, a window or door stays closed. Clicking it does not open it. It may show a gentle indication that it is not available yet.
- On or after its day, clicking it opens it.
- When a window or door is opened, a picture pops out with  a wish for that day. The visitor can close the popup afterwards.
- Once opened, a window or door stays open permanently. Its state is remembered between visits, so when the visitor returns, all previously opened windows and the door still appear open.
- A day that was missed can still be opened later, since any day that has already passed is available.

## Content

Each of the 24 days has its own content:

- one image

The content for all days is prepared in advance and stored with the website, so that it can be easily edited or replaced.

- The image for the roof will be provided
- The image for the house will be provided
- The windows should be made in code

## Technical notes

- The website is static and does not need a server or a database.
- The opened state of each window is stored in the visitor's browser.
- The current date is taken from the visitor's computer to decide which windows can be opened.
- Only desktop screen sizes are supported.