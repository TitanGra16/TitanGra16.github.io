const shapes = {
  sound:
    "M1 6h3V5h1V4h1V3h1V2h2v12H7v-1H6v-1H5v-1H4v-1H1zM10 5h1v1h1v4h-1v1h-1zM12 3h1v1h1v1h1v6h-1v1h-1v1h-1v-2h1V5h-1z",
  mute: "M1 6h3V5h1V4h1V3h1V2h2v12H7v-1H6v-1H5v-1H4v-1H1zM10 6h1V5h1v1h1v1h1V6h1V5h1v2h-1v2h1v2h-1v-1h-1V9h-1v1h-1v1h-2v-1h1V9h1V7h-1V6z",
  down: "M7 1h2v10h1V9h2V7h2v3h-2v2h-2v2H9v1H7v-1H6v-2H4v-2H2V7h2v2h2v2h1z",
  arrow:
    "M4 2h10v10h-2V6h-1v1h-1v1H9v1H8v1H7v1H6v1H5v1H4v1H2v-2h1v-1h1v-1h1V9h1V8h1V7h1V6h1V5h1V4H4z",
  menu: "M1 3h14v2H1zm0 4h14v2H1zm0 4h14v2H1z",
  close:
    "M2 2h2v1h1v1h1v1h1v1h2V5h1V4h1V3h1V2h2v2h-1v1h-1v1h-1v1h-1v2h1v1h1v1h1v1h1v2h-2v-1h-1v-1h-1v-1H9v-1H7v1H6v1H5v1H4v1H2v-2h1v-1h1v-1h1V9h1V7H5V6H4V5H3V4H2z",
  folder: "M1 2h6v1h1v1h6v1h1v1H3v1H2v5h1V8h1V7h12v3h-1v3h-1v1H1v-1H0V3h1z",
  user: "M6 1h4v1h1v1h1v4h-1v1h-1v1H6V8H5V7H4V3h1V2h1zM4 10h8v1h2v1h1v3H1v-3h1v-1h2z",
  mail: "M0 3h16v10H0zm2 2v1h1v1h2v1h1v1h1v1h2V9h1V8h1V7h2V6h1V5h-3v1h-1v1H9v1H7V7H6V6H5V5z",
  heart:
    "M2 2h4v1h1v1h2V3h1V2h4v1h1v1h1v5h-2v2h-2v2h-2v1H9v1H7v-1H6v-1H4v-2H2V9H0V4h1V3h1z",
  github:
    "M8 0C3.58 0 0 3.66 0 8.17c0 3.61 2.29 6.67 5.47 7.76.4.07.55-.18.55-.4l-.01-1.52c-2.23.49-2.7-1.1-2.7-1.1-.36-.95-.89-1.2-.89-1.2-.73-.51.05-.5.05-.5.8.06 1.23.85 1.23.85.71 1.25 1.87.89 2.33.68.07-.53.28-.89.51-1.09-1.78-.21-3.65-.91-3.65-4.04 0-.9.31-1.63.82-2.2-.08-.21-.36-1.04.08-2.17 0 0 .67-.22 2.2.84A7.53 7.53 0 0 1 8 3.8c.68 0 1.36.09 2 .28 1.53-1.06 2.2-.84 2.2-.84.44 1.13.16 1.96.08 2.17.51.57.82 1.3.82 2.2 0 3.14-1.87 3.83-3.66 4.03.29.26.55.75.55 1.52l-.01 2.37c0 .22.14.48.55.4A8.16 8.16 0 0 0 16 8.17C16 3.66 12.42 0 8 0Z",
};

export default function Icon({ name }: { name: keyof typeof shapes }) {
  return (
    <svg
      className={`icon ${name}`}
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="currentColor"
    >
      <path d={shapes[name]} fillRule="evenodd" />
    </svg>
  );
}
