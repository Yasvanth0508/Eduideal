import React from "react";
import css from "./art.module.css";

/* Drawings of the Solutions cards. They share one kit of glass, liquid and
   particles. `on` moves each drawing from the question to its answer. */

const GLASS = "rgb(255 255 255 / 0.2)";
const EDGE = "rgb(255 255 255 / 0.92)";
const DARK = "#1B1B24";

type Props = { on: boolean };
/** Moves a part when the card opens. It waits until the cover has turned. */
const move = (on: boolean, from: string, to: string, wait = 0.5) =>
  ({
    transform: on ? to : from,
    transition: `transform 1.1s cubic-bezier(.3,.7,.2,1) ${on ? wait : 0}s`,
  }) as const;
const show = (on: boolean, wait = 0.9) =>
  ({
    opacity: on ? 1 : 0,
    transition: `opacity .5s ease ${on ? wait : 0}s`,
  }) as const;

function Scene({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 360 300"
      className="block h-full w-full"
      role="img"
      aria-label={label}
      fontFamily="inherit"
    >
      {children}
    </svg>
  );
}
/** Short word on a pill. */
function Tag({
  x,
  y,
  children,
  wide = 88,
  dark = false,
}: {
  x: number;
  y: number;
  children: string;
  wide?: number;
  dark?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-wide / 2}
        y={-17}
        width={wide}
        height={34}
        rx={17}
        fill={dark ? DARK : "#fff"}
      />
      <text
        y={7}
        textAnchor="middle"
        fontSize={19}
        fontWeight={800}
        fill={dark ? "#fff" : DARK}
      >
        {children}
      </text>
    </g>
  );
}
function Flame({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        className={css.flame}
        d="M0 0C-20 0-24-17-14-29C-13-20-8-20-7-27C-5-40 4-46 5-54C16-42 25-27 21-13C18-4 10 0 0 0Z"
        fill="#FFB31A"
      />
      <path
        className={css.flame}
        d="M1 0C-9 0-11-9-5-16C-2-20 1-22 2-28C9-20 13-13 11-7C9-2 6 0 1 0Z"
        fill="#FFF0B8"
        style={{ animationDelay: "-.2s" }}
      />
    </g>
  );
}
/** Straight glass with a liquid of any level. */
function Beaker({
  x,
  y,
  w,
  h,
  liquid,
  level,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  liquid: string;
  /** Height of the liquid. */
  level: number;
  children?: React.ReactNode;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={GLASS} />
      <path
        d={`M${x + 5} ${y + h - level}H${x + w - 5}V${y + h - 16}Q${x + w - 5} ${y + h - 5} ${x + w - 16} ${y + h - 5}H${x + 16}Q${x + 5} ${y + h - 5} ${x + 5} ${y + h - 16}Z`}
        fill={liquid}
      />
      {children}
      <path
        d={`M${x - 7} ${y}H${x}V${y + h - 16}Q${x} ${y + h} ${x + 16} ${y + h}H${x + w - 16}Q${x + w} ${y + h} ${x + w} ${y + h - 16}V${y}H${x + w + 7}`}
        fill="none"
        stroke={EDGE}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** 1. A warm flask: the volume grows past the mark, the mass does not. */
export function WarmFlask({ on }: Props) {
  const dots = [
    [150, 214],
    [177, 226],
    [207, 212],
    [164, 190],
    [194, 188],
    [180, 206],
  ];
  return (
    <Scene label="A flask is heated. The liquid rises above the mark on its neck.">
      <path
        d="M165 40V126C165 134 118 168 118 212Q118 244 148 244H212Q242 244 242 212C242 168 195 134 195 126V40Z"
        fill={GLASS}
      />
      <path
        d="M165 124C165 134 118 168 118 212Q118 244 148 244H212Q242 244 242 212C242 168 195 134 195 124Z"
        fill="#FFD9DC"
      />
      <rect
        x={166}
        y={62}
        width={28}
        height={66}
        fill="#FFD9DC"
        style={{
          ...move(on, "scaleY(.52)", "scaleY(1)"),
          transformOrigin: "180px 128px",
        }}
      />
      {dots.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={8}
          fill="#8F0F1C"
          className={css.bob}
          style={{ animationDelay: `${-i * 0.6}s` }}
        />
      ))}
      <path
        d="M158 38H202M165 40V126C165 134 118 168 118 212Q118 244 148 244H212Q242 244 242 212C242 168 195 134 195 126V40"
        fill="none"
        stroke={EDGE}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d="M154 94H206"
        stroke={DARK}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <g style={show(on, 0.4)}>
        <Flame x={156} y={292} size={0.72} />
        <Flame x={180} y={294} size={0.86} />
        <Flame x={204} y={292} size={0.72} />
      </g>
      <g style={show(on, 1.3)}>
        <Tag x={282} y={92} wide={98}>
          M falls
        </Tag>
        <Tag x={58} y={196} wide={104} dark>
          m stays
        </Tag>
      </g>
    </Scene>
  );
}

/** 2. Water is added: the same eight particles in more liquid. */
export function Dilute({ on }: Props) {
  const before = [
    [128, 232],
    [152, 244],
    [178, 234],
    [204, 246],
    [230, 232],
    [140, 252],
    [190, 252],
    [218, 252],
  ];
  const after = [
    [130, 138],
    [176, 158],
    [226, 134],
    [146, 192],
    [206, 194],
    [130, 236],
    [182, 238],
    [230, 232],
  ];
  return (
    <Scene label="Water is poured into a strong juice. The liquid rises and gets paler. The number of particles stays eight.">
      <path
        d="M66 34H164Q184 34 184 54V72H160V60H66Z"
        fill="#fff"
        opacity={0.95}
      />
      <circle cx={104} cy={24} r={13} fill="#FFC83D" />
      <rect x={99} y={24} width={10} height={14} fill="#FFC83D" />
      <rect
        x={165}
        y={72}
        width={14}
        height={150}
        fill="#BFE6FF"
        style={{
          ...move(on, "scaleY(0)", "scaleY(1)", 0.35),
          transformOrigin: "172px 72px",
        }}
      />
      <Beaker x={104} y={98} w={152} h={172} liquid="transparent" level={20}>
        <rect
          x={109}
          y={116}
          width={142}
          height={149}
          rx={9}
          style={{
            transform: on ? "scaleY(1)" : "scaleY(.36)",
            transformOrigin: "180px 265px",
            fill: on ? "#D9B8FF" : "#A34DF0",
            transition: `transform 1.4s ease ${on ? 0.6 : 0}s, fill 1.4s ease ${on ? 0.6 : 0}s`,
          }}
        />
        {before.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={8}
            fill="#34105E"
            style={move(
              on,
              "translate(0px,0px)",
              `translate(${after[i][0] - x}px,${after[i][1] - y}px)`,
              0.7,
            )}
          />
        ))}
      </Beaker>
      <g style={show(on, 1.6)}>
        <Tag x={298} y={62} wide={96}>
          Still 8
        </Tag>
      </g>
    </Scene>
  );
}

/** 3. The cap comes off and the gas leaves the drink. */
export function Soda({ on }: Props) {
  const bubbles = [
    [154, 246, 6],
    [168, 226, 8],
    [184, 250, 5],
    [198, 232, 7],
    [208, 250, 5],
    [174, 256, 7],
    [190, 214, 6],
    [160, 208, 5],
  ];
  return (
    <Scene label="A soda bottle is opened. The cap flies off and bubbles rise.">
      <path
        d="M164 74V112C164 130 138 140 138 172V262Q138 278 154 278H206Q222 278 222 262V172C222 140 196 130 196 112V74Z"
        fill={GLASS}
      />
      <path
        d="M164 122C162 136 143 146 143 174V260Q143 273 156 273H204Q217 273 217 260V174C217 146 198 136 196 122Z"
        fill="#6B1F0A"
      />
      {bubbles.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="#FFE2C4"
          className={on ? css.bubble : undefined}
          style={
            {
              "--rise": "-150px",
              animationDelay: `${-i * 0.37}s`,
              animationDuration: `${1.7 + (i % 3) * 0.4}s`,
              opacity: on || i < 3 ? 1 : 0,
            } as React.CSSProperties
          }
        />
      ))}
      <rect x={138} y={184} width={84} height={52} fill="#fff" />
      <text
        x={180}
        y={218}
        textAnchor="middle"
        fontSize={24}
        fontWeight={800}
        fill="#D4440C"
      >
        SODA
      </text>
      <path
        d="M164 74V112C164 130 138 140 138 172V262Q138 278 154 278H206Q222 278 222 262V172C222 140 196 130 196 112V74Z"
        fill="none"
        stroke={EDGE}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <g
        style={{
          ...move(on, "none", "translate(76px,-26px) rotate(38deg)", 0.45),
          transformOrigin: "180px 62px",
        }}
      >
        <path
          d="M156 78V60Q156 50 166 50H194Q204 50 204 60V78L198 73L192 78L186 73L180 78L174 73L168 78L162 73Z"
          fill="#FFD23F"
        />
      </g>
      <g style={show(on, 0.7)}>
        {[
          [172, 52, 7],
          [190, 36, 9],
          [168, 26, 6],
          [196, 60, 5],
        ].map(([x, y, r], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="#fff"
            className={css.vapour}
            style={{ animationDelay: `${-i * 0.8}s` }}
          />
        ))}
        <Tag x={72} y={76} wide={104}>
          p drops
        </Tag>
        <Tag x={294} y={150} wide={104} dark>
          x drops
        </Tag>
      </g>
    </Scene>
  );
}

/** 4. Two liquids share a flask. Then the straight lines of the law appear. */
export function TwoLiquids({ on }: Props) {
  const surface = [0, 1, 2, 3, 4, 5, 6];
  const line = (length: number, wait: number) =>
    ({
      strokeDasharray: length,
      strokeDashoffset: on ? 0 : length,
      transition: `stroke-dashoffset 1s ease ${on ? wait : 0}s`,
    }) as const;
  return (
    <Scene label="Two kinds of molecules leave one liquid. A graph then shows two straight lines that add up to the total pressure.">
      <g
        style={{
          opacity: on ? 0 : 1,
          transition: `opacity .4s ease ${on ? 0.45 : 0}s`,
        }}
      >
        <Beaker x={92} y={70} w={176} h={200} liquid="#0A4F4F" level={92}>
          {surface.map((i) => (
            <circle
              key={i}
              cx={110 + i * 23.4}
              cy={184}
              r={10.5}
              fill={i % 2 ? "#FFC83D" : "#fff"}
            />
          ))}
          {[
            [122, 216, 0],
            [156, 236, 1],
            [190, 214, 0],
            [222, 238, 1],
            [240, 212, 1],
            [128, 246, 1],
          ].map(([x, y, kind], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={10.5}
              fill={kind ? "#FFC83D" : "#fff"}
              opacity={0.75}
            />
          ))}
          {[
            [122, 140, 0],
            [160, 118, 1],
            [202, 144, 1],
            [236, 112, 0],
            [186, 90, 1],
          ].map(([x, y, kind], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={10.5}
              fill={kind ? "#FFC83D" : "#fff"}
              className={css.vapour}
              style={{ animationDelay: `${-i * 0.7}s` }}
            />
          ))}
        </Beaker>
      </g>
      <g style={show(on, 0.7)}>
        <path
          d="M70 40V248H300V40"
          fill="none"
          stroke={EDGE}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={70}
          y={280}
          textAnchor="middle"
          fontSize={19}
          fontWeight={700}
          fill="#fff"
        >
          only B
        </text>
        <text
          x={300}
          y={280}
          textAnchor="middle"
          fontSize={19}
          fontWeight={700}
          fill="#fff"
        >
          only A
        </text>
      </g>
      <path
        d="M70 248L300 72"
        stroke="#fff"
        strokeWidth={7}
        strokeLinecap="round"
        style={line(300, 1)}
      />
      <path
        d="M70 152L300 248"
        stroke="#FFC83D"
        strokeWidth={7}
        strokeLinecap="round"
        style={line(260, 1.2)}
      />
      <path
        d="M70 152L300 72"
        stroke="#7DF0DC"
        strokeWidth={9}
        strokeLinecap="round"
        style={line(260, 1.6)}
      />
      <g style={show(on, 2)}>
        <Tag x={150} y={84} wide={82}>
          Total
        </Tag>
      </g>
    </Scene>
  );
}

/** A molecule with a face, so attraction and dislike can be seen. */
function Friend({
  x,
  y,
  color,
  happy,
  look,
}: {
  x: number;
  y: number;
  color: string;
  happy: boolean;
  look: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={33} fill={color} />
      <circle cx={-10 + look * 4} cy={-7} r={7} fill="#fff" />
      <circle cx={12 + look * 4} cy={-7} r={7} fill="#fff" />
      <circle cx={-10 + look * 7} cy={-6} r={3.4} fill={DARK} />
      <circle cx={12 + look * 7} cy={-6} r={3.4} fill={DARK} />
      <path
        d={happy ? "M-9 9Q1 20 11 9" : "M-8 15Q1 7 10 15"}
        fill="none"
        stroke={DARK}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  );
}
/** 5. One pair moves apart, the other pair hugs. */
export function Friends({ on }: Props) {
  return (
    <Scene label="One pair of molecules moves apart, which is a positive deviation. Another pair comes closer, which is a negative deviation.">
      <path
        d="M180 34V270"
        stroke="#fff"
        strokeOpacity={0.35}
        strokeWidth={4}
        strokeDasharray="2 13"
        strokeLinecap="round"
      />
      <g style={move(on, "none", "translateX(-12px)")}>
        <Friend
          x={56}
          y={160}
          color="#FF7A59"
          happy={false}
          look={on ? -1 : 1}
        />
      </g>
      <g style={move(on, "none", "translateX(12px)")}>
        <Friend
          x={124}
          y={160}
          color="#FFC83D"
          happy={false}
          look={on ? 1 : -1}
        />
      </g>
      <g style={move(on, "none", "translateX(11px)")}>
        <Friend x={234} y={160} color="#FF7A59" happy look={1} />
      </g>
      <g style={move(on, "none", "translateX(-11px)")}>
        <Friend x={306} y={160} color="#66E0A3" happy look={-1} />
      </g>
      <g style={show(on)}>
        <path
          d="M34 84Q90 24 146 84"
          fill="none"
          stroke="#fff"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <path
          d="M34 84H146"
          stroke="#fff"
          strokeOpacity={0.55}
          strokeWidth={4}
          strokeDasharray="7 9"
        />
        <path
          d="M214 62Q270 122 326 62"
          fill="none"
          stroke="#fff"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <path
          d="M214 62H326"
          stroke="#fff"
          strokeOpacity={0.55}
          strokeWidth={4}
          strokeDasharray="7 9"
        />
        <Tag x={90} y={238} wide={112}>
          Positive
        </Tag>
        <Tag x={270} y={238} wide={116} dark>
          Negative
        </Tag>
      </g>
    </Scene>
  );
}

/** 6. A still: flask and receiver end up with the same mixture. */
export function Still({ on }: Props) {
  const line = "#6A4A00";
  return (
    <Scene label="A distillation flask boils. The liquid in the flask and in the receiver both read 95 percent.">
      <Flame x={98} y={290} size={0.95} />
      <path
        d="M86 66V122C86 136 46 150 46 188A52 46 0 0 0 150 188C150 150 110 136 110 122V66Z"
        fill="#fff"
        fillOpacity={0.5}
      />
      <path d="M48 180A52 46 0 0 0 148 180Z" fill="#E4572E" />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={78 + i * 14}
          cy={216}
          r={5}
          fill="#FFD9C9"
          className={css.bubble}
          style={
            {
              "--rise": "-34px",
              animationDelay: `${-i * 0.6}s`,
            } as React.CSSProperties
          }
        />
      ))}
      <path
        d="M86 58V122C86 136 46 150 46 188A52 46 0 0 0 150 188C150 150 110 136 110 122V98L250 168"
        fill="none"
        stroke={line}
        strokeWidth={6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M110 74L262 150"
        stroke={line}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path d="M136 82L232 130L220 158L124 110Z" fill="#2F9BE0" />
      <rect x={82} y={42} width={32} height={18} rx={5} fill={line} />
      {[0, 1].map((i) => (
        <circle
          key={i}
          cx={256}
          cy={172}
          r={5.5}
          fill="#E4572E"
          className={css.bubble}
          style={
            {
              "--rise": "52px",
              animationDelay: `${-i * 1.3}s`,
            } as React.CSSProperties
          }
        />
      ))}
      <path
        d="M232 184V252Q232 266 246 266H288Q302 266 302 252V184Z"
        fill="#fff"
        fillOpacity={0.5}
      />
      <rect
        x={235}
        y={208}
        width={64}
        height={55}
        rx={8}
        fill="#E4572E"
        style={{
          ...move(on, "scaleY(.3)", "scaleY(1)"),
          transformOrigin: "267px 263px",
        }}
      />
      <path
        d="M226 184H232V252Q232 266 246 266H288Q302 266 302 252V184H308"
        fill="none"
        stroke={line}
        strokeWidth={6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g style={show(on, 1.1)}>
        <Tag x={98} y={194} wide={74}>
          95 %
        </Tag>
        <Tag x={267} y={236} wide={74}>
          95 %
        </Tag>
      </g>
    </Scene>
  );
}

/** 7. Sugar takes places at the surface, so less vapour leaves. */
export function CrowdedSurface({ on }: Props) {
  const vapour = [
    [116, 104],
    [150, 76],
    [184, 108],
    [216, 72],
    [244, 108],
    [130, 58],
    [198, 46],
  ];
  return (
    <Scene label="Sugar particles take places at the surface of the water. Fewer water molecules are left in the vapour.">
      <Beaker x={82} y={34} w={196} h={236} liquid="#0A5A39" level={120}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const sugar = i % 2 === 1;
          return (
            <g key={i}>
              <circle
                cx={102 + i * 26}
                cy={152}
                r={12}
                fill="#fff"
                style={
                  sugar ? move(on, "none", "translateY(44px)", 0.6) : undefined
                }
              />
              {sugar && (
                <rect
                  x={90 + i * 26}
                  y={140}
                  width={24}
                  height={24}
                  rx={5}
                  fill="#FFC83D"
                  style={{
                    ...move(on, "translateY(-190px)", "none", 0.45),
                  }}
                />
              )}
            </g>
          );
        })}
        {[
          [108, 224],
          [154, 236],
          [206, 236],
          [252, 224],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={12} fill="#fff" opacity={0.55} />
        ))}
        {vapour.map(([x, y], i) => (
          <g
            key={i}
            style={{
              opacity: on && i % 2 === 0 ? 0 : 1,
              transition: `opacity .7s ease ${on ? 1.2 : 0}s`,
            }}
          >
            <circle
              cx={x}
              cy={y}
              r={11}
              fill="#fff"
              className={css.vapour}
              style={{ animationDelay: `${-i * 0.5}s` }}
            />
          </g>
        ))}
      </Beaker>
      <g style={show(on, 1.6)}>
        <Tag x={306} y={84} wide={92}>
          Less p
        </Tag>
      </g>
    </Scene>
  );
}

/** 8. One thermometer: the freezing mark goes down, the boiling mark goes up. */
export function TwoMarks({ on }: Props) {
  return (
    <Scene label="A thermometer between ice and a hot pot. For one molal sugar solution freezing moves to minus 1.86 and boiling to 100.52 degrees Celsius.">
      <g className={css.bob}>
        <path d="M34 214L74 190L112 214V258L74 282L34 258Z" fill="#CFF1FF" />
        <path d="M34 214L74 236L112 214L74 190Z" fill="#fff" />
        <path d="M74 236V282L34 258V214Z" fill="#8CD8FA" />
      </g>
      <path
        d="M254 76H338V108Q338 126 320 126H272Q254 126 254 108Z"
        fill="#FF7A59"
      />
      <path
        d="M244 72H348"
        stroke="#fff"
        strokeWidth={9}
        strokeLinecap="round"
      />
      {[272, 296, 320].map((x, i) => (
        <path
          key={x}
          d={`M${x} 56q-8-9 0-18t0-18`}
          fill="none"
          stroke="#fff"
          strokeWidth={6}
          strokeLinecap="round"
          className={css.vapour}
          style={{ animationDelay: `${-i * 0.9}s` }}
        />
      ))}
      <rect x={164} y={18} width={32} height={222} rx={16} fill="#fff" />
      <circle cx={180} cy={250} r={29} fill="#fff" />
      <circle cx={180} cy={250} r={19} fill="#F0423C" />
      <rect x={173} y={70} width={14} height={180} rx={7} fill="#F0423C" />
      <path
        d="M158 88H202M158 192H202"
        stroke="#fff"
        strokeOpacity={0.6}
        strokeWidth={5}
        strokeDasharray="5 7"
      />
      <g style={move(on, "none", "translateY(-30px)")}>
        <path
          d="M156 88H204"
          stroke={DARK}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>
      <g style={move(on, "none", "translateY(30px)")}>
        <path
          d="M156 192H204"
          stroke={DARK}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>
      <g
        style={{
          opacity: on ? 0 : 1,
          transition: "opacity .3s ease",
        }}
      >
        <Tag x={108} y={88} wide={92}>
          100 °C
        </Tag>
        <Tag x={246} y={192} wide={76}>
          0 °C
        </Tag>
      </g>
      <g style={show(on, 1.3)}>
        <Tag x={90} y={58} wide={124} dark>
          100.52 °C
        </Tag>
        <Tag x={274} y={222} wide={124} dark>
          −1.86 °C
        </Tag>
      </g>
    </Scene>
  );
}

/** 9. A U-tube: water crosses the membrane and the salt side rises. */
export function Membrane({ on }: Props) {
  const tube = "M70 30V214Q70 274 130 274H230Q290 274 290 214V30";
  const inner = "M126 30V206Q126 218 138 218H222Q234 218 234 206V30";
  return (
    <Scene label="Water passes through a membrane from the pure side to the salt side, and the level of the salt side rises.">
      <g transform="translate(9 16) scale(.95)">
        <path
          d={`${tube}H234V206Q234 218 222 218H138Q126 218 126 206V30Z`}
          fill={GLASS}
        />
        <path
          d="M73 150H123V206Q123 221 138 221H180V271H130Q73 271 73 214Z"
          fill="#BFE9FF"
        />
        <path
          d="M287 150H237V206Q237 221 222 221H180V271H230Q287 271 287 214Z"
          fill="#FFD36B"
        />
        <rect
          x={73}
          y={96}
          width={50}
          height={56}
          fill="#BFE9FF"
          style={{
            ...move(on, "scaleY(1)", "scaleY(0)"),
            transformOrigin: "98px 152px",
          }}
        />
        <rect
          x={237}
          y={42}
          width={50}
          height={110}
          fill="#FFD36B"
          style={{
            ...move(on, "scaleY(.5)", "scaleY(1)"),
            transformOrigin: "262px 152px",
          }}
        />
        {[
          [252, 176],
          [272, 198],
          [254, 224],
          [226, 244],
          [204, 256],
          [270, 238],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={8} fill="#C0222E" />
        ))}
        <path
          d={tube}
          fill="none"
          stroke={EDGE}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d={inner}
          fill="none"
          stroke={EDGE}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d="M180 218V274"
          stroke={DARK}
          strokeWidth={6}
          strokeDasharray="8 7"
        />
        <g style={show(on, 0.4)}>
          {[232, 246, 260].map((y, i) => (
            <circle
              key={y}
              cx={142}
              cy={y}
              r={6}
              fill="#0B6BB0"
              className={css.cross}
              style={{ animationDelay: `${-i * 0.9}s` }}
            />
          ))}
        </g>
        <g style={show(on, 1.3)}>
          <path
            d="M212 148V54M203 63L212 50L221 63M203 139L212 152L221 139"
            fill="none"
            stroke="#fff"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={180} cy={101} r={21} fill="#fff" />
          <text
            x={180}
            y={109}
            textAnchor="middle"
            fontSize={25}
            fontWeight={800}
            fill={DARK}
          >
            π
          </text>
        </g>
        <text
          x={98}
          y={22}
          textAnchor="middle"
          fontSize={18}
          fontWeight={800}
          fill="#fff"
        >
          water
        </text>
        <text
          x={262}
          y={22}
          textAnchor="middle"
          fontSize={18}
          fontWeight={800}
          fill="#fff"
        >
          salt water
        </text>
      </g>
    </Scene>
  );
}

/** 10. NaCl splits in two, ethanoic acid pairs up. */
export function SplitAndPair({ on }: Props) {
  const ball = (color: string, text: string, r: number, ink = "#fff") => (
    <>
      <circle r={r} fill={color} />
      <text y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={ink}>
        {text}
      </text>
    </>
  );
  return (
    <Scene label="Sodium chloride splits into two ions, so i is two. Two acid molecules join, so i is one half.">
      <g style={move(on, "translate(106px,92px)", "translate(62px,92px)")}>
        {ball("#8B5CF6", "Na⁺", 32)}
      </g>
      <g style={move(on, "translate(158px,92px)", "translate(196px,92px)")}>
        {ball("#2FC46B", "Cl⁻", 38, "#06251A")}
      </g>
      <g style={move(on, "translate(74px,214px)", "translate(98px,214px)")}>
        {ball("#FF7A59", "acid", 32, "#2B0B00")}
      </g>
      <g style={move(on, "translate(190px,214px)", "translate(160px,214px)")}>
        {ball("#FF7A59", "acid", 32, "#2B0B00")}
      </g>
      <g style={show(on, 1.2)}>
        <Tag x={292} y={92} wide={84}>
          i = 2
        </Tag>
        <Tag x={292} y={214} wide={84}>
          i = ½
        </Tag>
      </g>
      <g style={{ opacity: on ? 0 : 1, transition: "opacity .3s ease" }}>
        <Tag x={292} y={92} wide={84}>
          i = ?
        </Tag>
        <Tag x={292} y={214} wide={84}>
          i = ?
        </Tag>
      </g>
      <path
        d="M40 153H320"
        stroke="#fff"
        strokeOpacity={0.25}
        strokeWidth={4}
        strokeDasharray="2 13"
        strokeLinecap="round"
      />
    </Scene>
  );
}

/** Test tube of the rack. It fills when the card is known. */
export function Tube({ full, color }: { full: boolean; color: string }) {
  return (
    <svg viewBox="0 0 24 38" className="h-full w-full" aria-hidden>
      <path d="M5 4V27A7 7 0 0 0 19 27V4Z" fill="#fff" />
      <path
        d="M6.5 9H17.5V27A5.5 5.5 0 0 1 6.5 27Z"
        fill={color}
        style={{
          transform: full ? "scaleY(1)" : "scaleY(.24)",
          transformOrigin: "12px 32.5px",
          opacity: full ? 1 : 0.45,
          transition: "transform .6s cubic-bezier(.3,.8,.3,1.2), opacity .4s",
        }}
      />
      <path
        d="M2.5 4H21.5M5 4V27A7 7 0 0 0 19 27V4"
        fill="none"
        stroke="#3A3A44"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}
