import type { ComponentProps } from 'react';

import { ClientOnly } from '@tanstack/react-router';

import {
  ThemeToggler,
  type Direction,
  type Resolved,
  type ThemeSelection,
} from '@animate-ui/react/primitives/effects/theme-toggler';
import { useTheme } from '@app/components/theme-provider';
import { Moon, Sun } from 'lucide-react';

import { cn } from '@rcomp/lib/utils';
import { Button } from '@rcomp/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@rcomp/ui/dropdown-menu';

interface ModeToggleProps {
  className?: string;
  direction?: Direction;
}

function ModeToggleButton({ className, ...props }: ComponentProps<typeof Button>) {
  return (
    <Button variant="outline" size="icon" className={cn('relative', className)} {...props}>
      <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}

function ModeToggleClient({ className, direction = 'ltr' }: ModeToggleProps) {
  const { theme, setTheme } = useTheme();
  const resolvedTheme: Resolved =
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;

  return (
    <ThemeToggler
      theme={theme as ThemeSelection}
      resolvedTheme={resolvedTheme}
      setTheme={setTheme}
      direction={direction}
    >
      {({ toggleTheme }) => {
        const handleThemeChange = (next: ThemeSelection) => {
          if (theme === next) return;
          toggleTheme(next);
        };

        return (
          <DropdownMenu>
            <DropdownMenuTrigger render={<ModeToggleButton className={className} />} />
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleThemeChange('light')}>Light</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleThemeChange('dark')}>Dark</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleThemeChange('system')}>System</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      }}
    </ThemeToggler>
  );
}

export function ModeToggle(props: ModeToggleProps) {
  return (
    <ClientOnly fallback={<ModeToggleButton className={props.className} />}>
      <ModeToggleClient {...props} />
    </ClientOnly>
  );
}
