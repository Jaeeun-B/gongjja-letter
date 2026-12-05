import { Stage } from '../kit/stage'
import type { Act } from '../kit/act'
import { Phone } from '../kit/phone'
import { Bar } from '../kit/window'
import { Expand } from '../kit/motion/Expand'
import { Count } from '../kit/motion/Count'
import { Icon } from '../kit/parts/Icon'
import './reader.css'

// 칼럼단 공짜: the reader app's landing demo, phone only. Started from the
// phone-touch gold. Story in three beats: the 2026 문집 list (context), a tap
// on 「그늘」 opens its card into the piece (action), a tap on the heart and
// the count rolls (result). It loops by being put back: close, and the card
// folds back into its place in the list, so no frame is ever empty.
//
// Real strings: 2026 문집, the three titles and their authors, the opening
// line of 「그늘」, the like count. Everything else is a line or a shape.

type S = { open: boolean; liked: boolean }

const START: S = { open: false, liked: false }

const CARD = { x: 16, h: 132 }
const TOPS = [150, 296, 442]
const PICK = 1
const REST = { x: 200, y: 300 }
const HEADER = 300
const LIKES = 128

const WORKS = [
  { title: '회고 외 다섯 편', author: '재은', art: 'gj-art--jaeun' },
  { title: '그늘', author: '예림', art: 'gj-art--yerim' },
  { title: '나는 내가 시한부였으면 좋겠다', author: '진희', art: 'gj-art--jinhee' },
]

const script = async (a: Act<S>) => {
  await a.wait(1100)
  a.mark('tap')
  await a.click('card')
  a.put({ open: true })
  await a.wait(1900)
  a.mark('like')
  await a.click('like')
  a.put({ liked: true })
  // The payoff holds
  await a.wait(2200)
  a.mark('close')
  await a.click('close')
  a.put({ open: false })
  await a.wait(900)
  // Hidden behind the card's clip now: the like is undone unseen
  await a.snap({ liked: false })
  await a.move(REST)
  await a.wait(300)
}

export default function GongjjaReader() {
  return (
    <Stage<S>
      width={400}
      height={520}
      compact={{ below: 400, width: 358, height: 520 }}
      initial={START}
      poster={{ open: true, liked: true }}
      script={script}
      cursor={{ at: REST, style: 'touch' }}
      className="gj"
    >
      {(s, rect, layout) => {
        const top = TOPS[PICK]
        const picked = WORKS[PICK]
        return (
          <>
            <Phone width={layout === 'compact' ? 326 : 300} className="gj-phone" data-open={s.open || undefined}>
              <div className="gj-list" data-back={s.open || undefined}>
                <header className="gj-head">
                  <span className="gj-eyebrow">칼럼단 공짜</span>
                  <span className="gj-title">산문집 점</span>
                </header>
                {TOPS.map((y, i) =>
                  i === PICK ? (
                    <span key={i} className="gj-slot" data-target="card" style={{ top: y }} />
                  ) : (
                    <div key={i} className={`gj-card ${WORKS[i].art}`} style={{ top: y }}>
                      <span className="gj-card__text">
                        <span className="gj-card__title">{WORKS[i].title}</span>
                        <span className="gj-card__sub">{WORKS[i].author}</span>
                      </span>
                    </div>
                  ),
                )}
                <nav className="gj-tabs">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="gj-tab" data-on={i === 0 || undefined}>
                      <span className="gj-tab__icon" />
                      <span className="gj-tab__label" />
                    </span>
                  ))}
                </nav>
              </div>

              {/* The picked card and its piece are one element */}
              <div className="gj-press" style={{ transformOrigin: `50% ${top + CARD.h / 2}px` }}>
                <Expand className="gj-detail" open={s.open} from={rect('card')} radius={22} duration={620}>
                  <div className="gj-detail__inner" style={{ transform: `translateY(${s.open ? 0 : CARD.h - HEADER}px)` }}>
                    <div
                      className={`gj-hero ${picked.art}`}
                      style={{ clipPath: s.open ? 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)' : `inset(0px ${CARD.x}px 0px ${CARD.x}px round 0px 0px 22px 22px)` }}
                    >
                      <span className="gj-close" data-target="close">
                        <Icon name="close" size={14} stroke={2} />
                      </span>
                      <span className="gj-hero__text" style={{ transform: `translateX(${s.open ? 0 : CARD.x}px)` }}>
                        <span className="gj-hero__title">{picked.title}</span>
                        <span className="gj-hero__sub">{picked.author}</span>
                      </span>
                    </div>
                    <div className="gj-body">
                      <p className="gj-first">여기서 조금만 기다려. 어디 가면 안 돼.</p>
                      <div className="gj-para">
                        <Bar w="94%" h={7} r={3} tone={2} />
                        <Bar w="88%" h={7} r={3} tone={2} />
                        <Bar w="91%" h={7} r={3} tone={2} />
                        <Bar w="56%" h={7} r={3} tone={2} />
                      </div>
                      <div className="gj-actions">
                        <span className="gj-like" data-target="like" data-on={s.liked || undefined}>
                          <span className="gj-like__icon">
                            <Icon name="heart" size={16} filled />
                          </span>
                          <Count value={s.liked ? LIKES + 1 : LIKES} />
                        </span>
                        <Bar w={64} h={7} r={3} tone={2} />
                      </div>
                      <div className="gj-para">
                        <Bar w="90%" h={7} r={3} tone={2} />
                        <Bar w="82%" h={7} r={3} tone={2} />
                      </div>
                    </div>
                  </div>
                </Expand>
              </div>
            </Phone>
          </>
        )
      }}
    </Stage>
  )
}
