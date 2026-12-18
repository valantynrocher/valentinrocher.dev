"use client";

import dynamic from "next/dynamic";

// Interior shares a route across case studies. Split at the client boundary
// so only CASE-005 loads the player, while keeping the server-rendered story.
export const AccessStory = dynamic(() => import("./Seats").then((module) => module.Seats));
