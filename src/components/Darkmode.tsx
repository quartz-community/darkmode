import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";
import { classNames } from "../util/lang";
import { i18n } from "../i18n";
// @ts-expect-error - inline script import handled by Quartz bundler
import darkmodeScript from "./scripts/darkmode.inline.ts";
import styles from "./styles/darkmode.scss";

// The icons' drawings: rendered inline, and declared in Darkmode.icons so that Quartz
// 5.6+ can serve them from one shared icon file instead.
const dayIcon = (
  <>
    <path d="M6 17.5c0-.83-.67-1.5-1.5-1.5h-3c-.83 0-1.5.67-1.5 1.5S.67 19 1.5 19h3c.83 0 1.5-.67 1.5-1.5M7.5 26c-.41 0-.79.17-1.06.44l-2 2q-.42.42-.44 1.06c0 .83.67 1.5 1.5 1.5.41 0 .79-.17 1.06-.44l2-2q.42-.42.44-1.06c0-.83-.67-1.5-1.5-1.5m10-20c.83 0 1.5-.67 1.5-1.5v-3c0-.83-.67-1.5-1.5-1.5S16 .67 16 1.5v3c0 .83.67 1.5 1.5 1.5m10 3q.64-.02 1.06-.44l2-2c.27-.27.44-.65.44-1.06 0-.83-.67-1.5-1.5-1.5q-.64.02-1.06.44l-2 2c-.27.27-.44.65-.44 1.06 0 .83.67 1.5 1.5 1.5M6.44 8.56c.27.27.65.44 1.06.44C8.33 9 9 8.33 9 7.5c0-.41-.17-.79-.44-1.06l-2-2C6.3 4.17 5.91 4 5.5 4 4.67 4 4 4.67 4 5.5c0 .41.17.79.44 1.06zM33.5 16h-3c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h3c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5m-4.94 10.44q-.42-.42-1.06-.44c-.83 0-1.5.67-1.5 1.5q.02.64.44 1.06l2 2q.42.42 1.06.44c.83 0 1.5-.67 1.5-1.5q-.02-.64-.44-1.06zM17.5 29c-.83 0-1.5.67-1.5 1.5v3c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-3c0-.83-.67-1.5-1.5-1.5m0-22C11.71 7 7 11.71 7 17.5S11.71 28 17.5 28 28 23.29 28 17.5 23.29 7 17.5 7m0 18c-4.14 0-7.5-3.36-7.5-7.5s3.36-7.5 7.5-7.5 7.5 3.36 7.5 7.5-3.36 7.5-7.5 7.5"></path>
  </>
);
const nightIcon = (
  <>
    <path d="M96.76 66.46c-.85-.85-2.15-1.07-3.23-.54-6.06 3-12.86 4.57-19.65 4.57-11.86 0-23-4.61-31.38-12.99-13.46-13.46-16.84-33.96-8.42-51.03.53-1.08.31-2.38-.54-3.23s-2.15-1.06-3.23-.53c-4.92 2.42-9.37 5.61-13.24 9.49-9.45 9.44-14.65 22-14.65 35.37s5.2 25.92 14.65 35.36 22 14.65 35.36 14.65 25.93-5.2 35.37-14.65c3.88-3.87 7.07-8.32 9.5-13.24.53-1.08.31-2.38-.54-3.23"></path>
  </>
);

const Darkmode: QuartzComponent = ({ displayClass, cfg }: QuartzComponentProps) => {
  const locale = i18n(cfg?.locale ?? "en-US");
  const darkModeLabel = locale.components.themeToggle.darkMode;
  const lightModeLabel = locale.components.themeToggle.lightMode;

  return (
    <button class={classNames(displayClass, "darkmode")} aria-label={darkModeLabel}>
      <svg
        data-icon="darkmode-day"
        xmlns="http://www.w3.org/2000/svg"
        class="dayIcon"
        viewBox="0 0 35 35"
        aria-label={darkModeLabel}
      >
        <title>{darkModeLabel}</title>
        {dayIcon}
      </svg>
      <svg
        data-icon="darkmode-night"
        xmlns="http://www.w3.org/2000/svg"
        class="nightIcon"
        viewBox="0 0 100 100"
        aria-label={lightModeLabel}
      >
        <title>{lightModeLabel}</title>
        {nightIcon}
      </svg>
    </button>
  );
};

Darkmode.beforeDOMLoaded = darkmodeScript;
Darkmode.css = styles;
Darkmode.icons = { "darkmode-day": dayIcon, "darkmode-night": nightIcon };

export default (() => Darkmode) satisfies QuartzComponentConstructor;
