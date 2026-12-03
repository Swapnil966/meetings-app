"use client";

import * as React from "react";
import { cn } from "cn";
import { Calendar as CalendarIcon } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Routes, Route, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { format, isValid } from "date-fns";
import axios from "axios";
import { useRef } from "react";

function Navbar() {
  const [date, setDate] = React.useState(undefined);
  const parsedDate = date ? new Date(date) : undefined;
  let userInput = useRef(null);
  let url =
    "https://meetings-app-cf8e3-default-rtdb.asia-southeast1.firebasedatabase.app/";

  function handleSubmit() {
    axios
      .post(`${url}meet.json`, {
        title: userInput.current.value,
        meetingDate: date,
      })
      .then((data) => console.log("Data received.."));
  }

  return (
    <>
      <div className="border-b border-neutral-100 py-3">
        <div className="max-w-4xl mx-auto items-center flex justify-between">
          <Link> My meetings </Link>
          <div className="flex gap-4 items-center">
            <Link to="/previous"> Past meetings </Link>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Add meetings</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Add new meeting</SheetTitle>
                  <SheetDescription>
                    Create new meetings with your members
                  </SheetDescription>
                </SheetHeader>
                <div className="grid flex-1 auto-rows-min gap-6 px-4">
                  <div className="grid gap-3">
                    <Label htmlFor="sheet-demo-name">Title</Label>
                    <Input
                      ref={userInput}
                      id="sheet-demo-name"
                      placeholder="Meeting title"
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="sheet-demo-username">Date</Label>
                    {/* <Input
                      id="sheet-demo-username"
                      placeholder="Meeting date"
                    /> */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          data-empty={!parsedDate || !isValid(parsedDate)}
                          className="w-full justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
                        >
                          <CalendarIcon />
                          {parsedDate && isValid(parsedDate) ? (
                            format(parsedDate, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={
                            parsedDate && isValid(parsedDate)
                              ? parsedDate
                              : undefined
                          }
                          onSelect={setDate}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <SheetFooter>
                  <Button onClick={handleSubmit}>Add Meetings</Button>
                  <SheetClose asChild>
                    <Button variant="outline">Close</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
