/** The hand-drawn round play button used by the career drawings and the voice note. Put it inside a button. */
export default function PlayMark({ playing }: { playing: boolean }) {
  return (
    <svg className="play-mark" viewBox="0 0 64 64" aria-hidden>
      <path className="disc" d="M31 6c14-1 26 9 27 24 1 15-10 27-25 28C18 59 6 48 6 33 6 18 16 7 31 6Z" />
      <path className="ring" d="M44 5C28-2 8 7 3 25c-5 19 7 35 25 37 18 2 34-11 34-30C62 20 55 10 45 6" />
      {playing ? (
        <path className="sign" d="M25.5 23.5c.4 6 .2 12-.2 17.5M38.5 23c-.3 6-.1 12 .3 18" />
      ) : (
        <path className="sign solid" d="M26 21.5c5.5 3 11.5 6.5 17 10.5-5.5 3.700-11 7.300-17 10.5-.6-7-.5-14 0-21Z" />
      )}
    </svg>
  );
}
