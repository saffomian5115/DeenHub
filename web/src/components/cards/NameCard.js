import BookmarkButton from "../BookmarkButton";
import Highlight from "../Highlight";
import { nameKey } from "@/lib/keys";

/**
 * name: { number, arabic, roman, urdu, english }
 * onSelect do (sirf client component se) to card pe click ho sakta hai, jaise audio chalane ke liye.
 */
export default function NameCard({ name, highlight = "", active = false, onSelect }) {
  const Body = onSelect ? "button" : "div";
  const bodyProps = onSelect ? { type: "button", onClick: () => onSelect(name), "aria-pressed": active } : {};

  return (
    <article id={`name-${name.number}`} className={`card scroll-mt-24 flex flex-col items-center gap-2 text-center ${onSelect ? "name-tile" : ""} ${active ? "active" : ""}`}>
      <Body {...bodyProps} className={`name-body block w-full text-center ${onSelect ? "cursor-pointer" : ""}`}>
        <span className="badge">{name.number}</span>
        <span className="arabic block !text-center" lang="ar"><Highlight text={name.arabic} query={highlight} /></span>
        <span className="roman block"><Highlight text={name.roman} query={highlight} /></span>
        {name.urdu && <span className="urdu lang-ur block !text-center" lang="ur"><Highlight text={name.urdu} query={highlight} /></span>}
        {name.english && <span className="english lang-en block !text-center"><Highlight text={name.english} query={highlight} /></span>}
      </Body>
      <BookmarkButton type="name" itemKey={nameKey(name.number)} />
    </article>
  );
}
