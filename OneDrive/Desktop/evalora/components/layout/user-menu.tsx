"use client";

import Link from "next/link";
import { ChevronsUpDownIcon, LogOutIcon, SettingsIcon } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { initials } from "@/lib/format";
import type { Role } from "@/types";

const ROLE_LABEL: Record<Role, string> = {
  admin: "Administrator",
  judge: "Judge",
  viewer: "Viewer",
};

export interface ShellUser {
  name: string;
  email: string;
  role: Role;
}

export function UserMenu({
  user,
  accountHref,
}: {
  user: ShellUser;
  accountHref: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-9 gap-2 px-1.5 sm:pr-2"
          aria-label={`Account menu for ${user.name}`}
        >
          <Avatar className="size-6.5">
            <AvatarFallback className="text-[0.65rem] font-medium">
              {initials(user.name)}
            </AvatarFallback>
          </Avatar>
          <span className="hidden max-w-32 truncate text-sm sm:inline">
            {user.name}
          </span>
          <ChevronsUpDownIcon className="hidden text-muted-foreground sm:block" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="flex flex-col gap-1.5 py-2">
          <span className="text-sm font-medium">{user.name}</span>
          <span className="truncate text-xs font-normal text-muted-foreground">
            {user.email}
          </span>
          <Badge variant="secondary" className="mt-0.5 w-fit">
            {ROLE_LABEL[user.role]}
          </Badge>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href={accountHref} className="gap-2">
            <SettingsIcon aria-hidden="true" className="size-4" />
            Account
          </Link>
        </DropdownMenuItem>

        {/* Placeholder until Supabase Auth lands in Phase 3: this is a link to
            the sign-in screen, not a session teardown. */}
        <DropdownMenuItem asChild>
          <Link href="/login" className="gap-2">
            <LogOutIcon aria-hidden="true" className="size-4" />
            Sign out
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
