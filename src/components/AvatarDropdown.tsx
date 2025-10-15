"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
// import { Text } from "@/components/ui/Text";
import { CircleUser, Settings, CreditCard, LogOut } from "lucide-react";
import { User } from "@/types";

// Production-ready Avatar dropdown component using shadcn/ui primitives + Tailwind + framer-motion.
// - Accessible
// - Keyboard friendly (inherited from shadcn DropdownMenu)
// - Lightweight and easily testable
// - Props allow server-side rendering friendly usage

type Props = {
  user?: User | null;
  onSignOut?: () => void;
};

export default function AvatarDropdown({ user, onSignOut }: Props) {
  const name = user?.full_name || "Anonymous";
  const email = user?.email || "";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="Open account menu"
          variant="ghost"
          className="inline-flex items-center gap-2 rounded-full p-1 hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <Avatar className="h-9 w-9">
            {/* {user?.imageUrl ? (
              <AvatarImage alt={`${name} avatar`} src={user.imageUrl} />
            ) : ( */}
            <AvatarFallback>
              {(name || "?").slice(0, 2).toUpperCase()}
            </AvatarFallback>
            {/* )} */}
          </Avatar>
          <span className="hidden md:flex flex-col items-start leading-tight">
            <span className="text-sm font-medium">{name}</span>
            <span className="text-xs text-muted-foreground truncate max-w-[10rem]">
              {email}
            </span>
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-56 p-1"
        asChild
      >
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="rounded-lg bg-popover shadow-lg border border-border overflow-hidden"
        >
          {/* Header: user info */}
          <div className="px-4 py-3">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                {/* {user?.imageUrl ? (
                  <AvatarImage alt={`${name} avatar`} src={user.imageUrl} />
                ) : ( */}
                <AvatarFallback>
                  {(name || "?").slice(0, 2).toUpperCase()}
                </AvatarFallback>
                {/* )} */}
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-semibold leading-tight">
                  {name}
                </span>
                {email ? (
                  <span className="text-xs text-muted-foreground truncate max-w-[12rem]">
                    {email}
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    No email
                  </span>
                )}
              </div>
            </div>
          </div>

          <DropdownMenuSeparator />

          {/* Menu items */}
          <div className="py-1">
            <DropdownMenuItem asChild>
              <Link href="/profile" className="flex items-center gap-2 w-full">
                <CircleUser className="h-4 w-4" />
                <span>Profile</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem asChild>
              <Link href="/settings" className="flex items-center gap-2 w-full">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem asChild>
              <Link href="/billing" className="flex items-center gap-2 w-full">
                <CreditCard className="h-4 w-4" />
                <span>Billing</span>
              </Link>
            </DropdownMenuItem>
          </div>

          <DropdownMenuSeparator />

          <div className="py-1">
            <DropdownMenuItem
              onSelect={(event) => {
                // stop default Link-like behavior
                event.preventDefault();
                onSignOut?.();
              }}
              className="flex items-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </div>
        </motion.div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
