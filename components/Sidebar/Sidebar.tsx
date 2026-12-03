"use client";

import { motion } from "motion/react";
import SidebarNav from "./SidebarNav";
import SidebarHeader from "./SidebarHeader";
import SidebarScroll from "./SidebarScroll";
import { ClosedIcon, OpenIcon } from "./icons";
import { Squircle } from "@squircle-js/react";
import { CommandMenuTrigger } from "../CommandMenuTrigger";
import { spring } from "@/lib/motion-tokens";

const PANEL_SHIFT = 400;

const Sidebar = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <div className="pointer-events-none absolute left-0 top-0 z-header h-full">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close sidebar" : "Open sidebar"}
        data-chrome
        className="pointer-events-auto absolute top-4 left-4 z-1 cursor-pointer rounded-sm bg-[#F4F4F9] p-2 dark:bg-popover"
      >
        {open ? <OpenIcon /> : <ClosedIcon />}
      </button>

      <Squircle asChild cornerRadius={23} cornerSmoothing={1}>
        <motion.div
          initial={false}
          animate={{ x: open ? 0 : -PANEL_SHIFT }}
          transition={spring.smooth}
          className="pointer-events-auto flex h-full w-88 flex-col bg-card p-4 pl-6"
        >
          <div className="mt-20 flex items-center justify-between gap-3">
            <SidebarHeader />
            <CommandMenuTrigger />
          </div>
          <SidebarScroll className="mt-4 min-h-0 flex-1">
            <SidebarNav />
          </SidebarScroll>
        </motion.div>
      </Squircle>
    </div>
  );
};

export default Sidebar;
