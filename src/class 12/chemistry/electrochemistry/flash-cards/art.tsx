import React from "react";
import {
  Arrow,
  Ball,
  Beaker,
  Bulb,
  DARK,
  draw,
  EDGE,
  GLASS,
  Meter,
  motion as css,
  move,
  Scene,
  show,
  Tag,
  Wire,
  Word,
  type Props,
} from "@/components/flash-cards/deck/kit";
import { TwoBeakers } from "@/components/flash-cards/deck/scenes";

/* Drawings of the Electrochemistry cards. */

const ZINC = "#C9D3E0";
const COPPER = "#D9793A";
/** Hides a part when the card opens. */
const hide = (on: boolean, wait = 0.5) =>
  ({
    opacity: on ? 0 : 1,
    transition: `opacity .5s ease ${on ? wait : 0}s`,
  }) as const;
const Plate = ({
  x,
  y,
  h,
  fill,
  w = 18,
}: {
  x: number;
  y: number;
  h: number;
  fill: string;
  w?: number;
}) => <rect x={x - w / 2} y={y} width={w} height={h} rx={4} fill={fill} />;

/** Two glasses, two bulbs: many ions or few ions. */
export function TwoBulbs({ on }: Props) {
  const spots = [
    [58, 226],
    [84, 248],
    [110, 224],
    [134, 246],
    [96, 202],
    [128, 208],
  ];
  return (
    <Scene label="A bulb over salt water shines brightly. A bulb over vinegar glows weakly.">
      {[0, 180].map((shift, side) => (
        <g key={shift} transform={`translate(${shift} 0)`}>
          <Wire d="M62 196V108H74" on={on && side === 0} />
          <Wire d="M128 196V108H116" on={on && side === 0} />
          <Bulb x={95} y={106} on={on} light={side ? 0.3 : 1} />
          <Beaker x={34} y={158} w={122} h={114} liquid="#4FA3F7" level={92}>
            <Plate x={62} y={178} h={66} fill={DARK} w={10} />
            <Plate x={128} y={178} h={66} fill={DARK} w={10} />
            {spots.map(([x, y], i) =>
              side && i > 1 ? (
                <g key={i}>
                  <circle cx={x - 5} cy={y} r={9} fill="#FFD23F" />
                  <circle cx={x + 6} cy={y} r={9} fill="#FF8A65" />
                </g>
              ) : (
                <Ball
                  key={i}
                  x={x}
                  y={y}
                  r={11}
                  fill={i % 2 ? "#FFD23F" : "#FF8A65"}
                  ink={DARK}
                  className={css.bob}
                >
                  {i % 2 ? "+" : "−"}
                </Ball>
              ),
            )}
          </Beaker>
        </g>
      ))}
      <g style={show(on, 1.2)}>
        <Tag x={95} y={24} wide={92}>
          strong
        </Tag>
        <Tag x={275} y={24} wide={82} dark>
          weak
        </Tag>
      </g>
    </Scene>
  );
}

/** The plates move apart and the conductance falls. */
export function PlatesApart({ on }: Props) {
  return (
    <Scene label="Two plates in a liquid move apart. The needle of the meter goes down.">
      <Meter x={180} y={48} on={on} from={48} to={-34} text="G" />
      <Beaker x={56} y={112} w={248} h={158} liquid="#0B5563" level={128}>
        <g style={move(on, "none", "translateX(-54px)")}>
          <Plate x={150} y={92} h={156} fill="#fff" w={16} />
        </g>
        <g style={move(on, "none", "translateX(54px)")}>
          <Plate x={210} y={92} h={156} fill="#fff" w={16} />
        </g>
        {[178, 204, 230].map((y, i) => (
          <Ball
            key={y}
            x={180}
            y={y}
            r={10}
            fill={i % 2 ? "#FF8A65" : "#FFD23F"}
            ink={DARK}
            className={css.bob}
          >
            {i % 2 ? "−" : "+"}
          </Ball>
        ))}
        <g style={show(on, 1.1)}>
          <Arrow from={[168, 160]} to={[112, 160]} />
          <Arrow from={[192, 160]} to={[248, 160]} />
        </g>
      </Beaker>
      <g style={show(on, 1.3)}>
        <Tag x={290} y={48} wide={104}>
          G falls
        </Tag>
        <Tag x={70} y={48} wide={108} dark>
          κ stays
        </Tag>
      </g>
    </Scene>
  );
}

/** The same six ions in more water. */
export function MoreRoom({ on }: Props) {
  const ions = [
    [122, 230],
    [150, 246],
    [178, 230],
    [206, 246],
    [234, 230],
    [164, 218],
  ];
  const far = [
    [106, 104],
    [180, 92],
    [250, 112],
    [118, 184],
    [246, 196],
    [178, 236],
  ];
  return (
    <Scene label="Water is added to a solution. The same ions have much more room.">
      <Beaker
        x={78}
        y={52}
        w={204}
        h={220}
        liquid="transparent"
        level={20}
        edge={DARK}
      >
        <rect
          x={83}
          y={72}
          width={194}
          height={195}
          rx={9}
          style={{
            transform: on ? "scaleY(1)" : "scaleY(.34)",
            transformOrigin: "180px 267px",
            fill: on ? "#A9DCFF" : "#1C8EEA",
            transition: `transform 1.3s ease ${on ? 0.5 : 0}s, fill 1.3s ease ${on ? 0.5 : 0}s`,
          }}
        />
        {ions.map(([x, y], i) => (
          <Ball
            key={i}
            x={x}
            y={y}
            r={15}
            fill={i % 2 ? "#E0262F" : "#1B1B24"}
            style={move(
              on,
              "none",
              `translate(${far[i][0] - x}px,${far[i][1] - y}px)`,
              0.6,
            )}
          >
            {i % 2 ? "−" : "+"}
          </Ball>
        ))}
      </Beaker>
      <g style={show(on, 1.5)}>
        <Tag x={62} y={30} wide={104} dark>
          κ falls
        </Tag>
        <Tag x={288} y={30} wide={118}>
          Λₘ rises
        </Tag>
      </g>
    </Scene>
  );
}

/** A straight line and a curve. */
export function LineAndCurve({ on }: Props) {
  return (
    <Scene label="A graph of molar conductivity against the square root of concentration. The strong electrolyte gives a straight line, the weak one a steep curve.">
      <path
        d="M66 34V246H318"
        fill="none"
        stroke={EDGE}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Word x={200} y={282}>
        √C
      </Word>
      <Word x={38} y={56}>
        Λₘ
      </Word>
      <g style={hide(on)}>
        <Word x={192} y={156} size={74}>
          ?
        </Word>
      </g>
      <path
        d="M66 82L306 122"
        fill="none"
        stroke="#FFD23F"
        strokeWidth={9}
        strokeLinecap="round"
        style={draw(on, 250, 0.7)}
      />
      <path
        d="M80 42C92 178 150 214 306 224"
        fill="none"
        stroke="#fff"
        strokeWidth={9}
        strokeLinecap="round"
        style={draw(on, 360, 1.1)}
      />
      <g style={show(on, 1.7)}>
        <Tag x={252} y={80} wide={92}>
          strong
        </Tag>
        <Tag x={236} y={182} wide={82} dark>
          weak
        </Tag>
      </g>
    </Scene>
  );
}

/** Two ions, two blocks that add up. */
export function AddIons({ on }: Props) {
  return (
    <Scene label="A sodium block and a chloride block stand side by side. Stacked they give the value of sodium chloride.">
      <path
        d="M36 262H324"
        stroke={EDGE}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <g style={move(on, "none", "translate(142px,-105px)", 0.6)}>
        <rect x={48} y={190} width={82} height={69} rx={8} fill="#FFD23F" />
        <Word x={89} y={218} fill={DARK}>
          Na⁺
        </Word>
        <Word x={89} y={244} fill={DARK}>
          50
        </Word>
      </g>
      <g>
        <rect x={190} y={154} width={82} height={105} rx={8} fill="#7CF0B2" />
        <Word x={231} y={200} fill={DARK}>
          Cl⁻
        </Word>
        <Word x={231} y={226} fill={DARK}>
          76
        </Word>
      </g>
      <g style={hide(on)}>
        <Word x={160} y={232} size={40}>
          +
        </Word>
      </g>
      <g style={show(on, 1.4)}>
        <path
          d="M292 88H304V256H292"
          fill="none"
          stroke="#fff"
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <Tag x={92} y={150} wide={118} dark>
          Λ° = 126
        </Tag>
        <Word x={231} y={68}>
          NaCl
        </Word>
      </g>
    </Scene>
  );
}

/** Three known salts make the unknown one. */
export function Puzzle({ on }: Props) {
  const Row = ({
    y,
    a,
    b,
    sign,
    ca,
    cb,
  }: {
    y: number;
    a: string;
    b: string;
    sign: string;
    ca: string;
    cb: string;
  }) => (
    <g>
      <Word x={48} y={y + 32} size={34} fill={DARK}>
        {sign}
      </Word>
      <rect x={78} y={y} width={112} height={46} rx={10} fill={ca} />
      <rect x={196} y={y} width={92} height={46} rx={10} fill={cb} />
      <Word x={134} y={y + 30} fill={DARK}>
        {a}
      </Word>
      <Word x={242} y={y + 30} fill={DARK}>
        {b}
      </Word>
    </g>
  );
  const acid = "#FF8A65";
  const proton = "#fff";
  const sodium = "#B8A4FF";
  const chloride = "#7CF0B2";
  return (
    <Scene label="Sodium acetate plus hydrochloric acid minus sodium chloride. Sodium and chloride cancel, acetic acid is left.">
      <Row y={16} a="CH₃COO⁻" b="Na⁺" sign="" ca={acid} cb={sodium} />
      <Row y={70} a="Cl⁻" b="H⁺" sign="+" ca={chloride} cb={proton} />
      <Row y={124} a="Cl⁻" b="Na⁺" sign="−" ca={chloride} cb={sodium} />
      <path
        d="M60 184H304"
        stroke={DARK}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <g
        stroke="#C0222E"
        strokeWidth={8}
        strokeLinecap="round"
        style={show(on, 0.7)}
      >
        <path d="M206 54L278 24M206 162L278 132" />
        <path d="M94 108L174 78M94 162L174 132" />
      </g>
      <g style={hide(on)}>
        <rect x={78} y={200} width={210} height={50} rx={10} fill={DARK} />
        <Word x={183} y={235} size={30}>
          ?
        </Word>
      </g>
      <g style={show(on, 1.2)}>
        <rect x={78} y={200} width={112} height={50} rx={10} fill={acid} />
        <rect x={196} y={200} width={92} height={50} rx={10} fill={proton} />
        <Word x={134} y={232} fill={DARK}>
          CH₃COO⁻
        </Word>
        <Word x={242} y={232} fill={DARK}>
          H⁺
        </Word>
      </g>
    </Scene>
  );
}

/** Two half cells. `run` lets the electrons walk. */
function TwoCells({
  run,
  children,
  bridge,
  left = "#9FD4F5",
  right = "#2D7FF0",
}: {
  run: boolean;
  children?: React.ReactNode;
  bridge?: React.CSSProperties;
  left?: string;
  right?: string;
}) {
  return (
    <>
      <Wire d="M82 150V62H278V150" on={run} />
      <Beaker x={30} y={160} w={126} h={112} liquid={left} level={84}>
        <Plate x={82} y={136} h={104} fill={ZINC} w={24} />
      </Beaker>
      <Beaker x={204} y={160} w={126} h={112} liquid={right} level={84}>
        <Plate x={278} y={136} h={104} fill={COPPER} w={24} />
      </Beaker>
      <g style={bridge}>
        <path
          d="M130 226V146Q130 128 148 128H212Q230 128 230 146V226"
          fill="none"
          stroke="#fff"
          strokeWidth={21}
          strokeLinejoin="round"
        />
        <path
          d="M130 224V146Q130 128 148 128H212Q230 128 230 146V224"
          fill="none"
          stroke="#FFE08A"
          strokeWidth={12}
          strokeLinejoin="round"
        />
      </g>
      {children}
    </>
  );
}
/** Zinc gives electrons, copper ions take them. */
export function Daniell({ on }: Props) {
  return (
    <Scene label="A Daniell cell. Electrons walk from zinc to copper and the bulb shines.">
      <TwoCells run={on}>
        <Bulb x={180} y={62} on={on} size={0.92} />
        <Word x={48} y={232} fill={DARK}>
          Zn
        </Word>
        <Word x={312} y={232}>
          Cu
        </Word>
        <g style={show(on, 1.1)}>
          <Tag x={60} y={36} wide={92}>
            anode
          </Tag>
          <Tag x={296} y={36} wide={108} dark>
            cathode
          </Tag>
        </g>
      </TwoCells>
    </Scene>
  );
}
/** The salt bridge is lifted out and the light goes off. */
export function NoBridge({ on }: Props) {
  return (
    <Scene label="The salt bridge is lifted out of the cell. The bulb goes dark and charges pile up.">
      <TwoCells
        run={!on}
        bridge={move(on, "none", "translateY(-46px) rotate(-5deg)", 0.4)}
        right="#5EC2B0"
        left="#5EC2B0"
      >
        <g
          style={{
            opacity: on ? 0 : 1,
            transition: `opacity .3s ease ${on ? 0.7 : 0}s`,
          }}
        >
          <Bulb x={180} y={56} on size={0.8} />
        </g>
        <g style={show(on, 0.7)}>
          <Bulb x={180} y={56} on={false} size={0.8} />
        </g>
        <g style={show(on, 1.1)}>
          {[
            [50, 214],
            [116, 236],
            [54, 246],
          ].map(([x, y]) => (
            <Ball key={x} x={x} y={y} r={13} fill="#C0222E">
              +
            </Ball>
          ))}
          {[
            [224, 246],
            [312, 214],
            [246, 216],
          ].map(([x, y]) => (
            <Ball key={x} x={x} y={y} r={13} fill="#1D4ED8">
              −
            </Ball>
          ))}
          <Tag x={302} y={36} wide={74}>
            0 V
          </Tag>
        </g>
      </TwoCells>
    </Scene>
  );
}

/** Hydrogen bubbles over platinum: the zero of the scale. */
export function ZeroPoint({ on }: Props) {
  return (
    <Scene label="Hydrogen gas bubbles over a platinum plate in acid. The meter shows exactly zero.">
      <Beaker x={62} y={104} w={164} h={168} liquid="#FFB3C7" level={128}>
        <path
          d="M118 40H98V74H118V218Q118 230 130 230H158Q170 230 170 218V40Z"
          fill={GLASS}
        />
        <path
          d="M144 26V168"
          stroke={DARK}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <rect x={126} y={164} width={36} height={50} rx={4} fill="#5B6275" />
        <path
          d="M36 57H118M118 40H98M98 74H118V218M170 218V40"
          fill="none"
          stroke={EDGE}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={126 + ((i * 11) % 38)}
            cy={224}
            r={6}
            fill="#fff"
            className={css.bubble}
            style={
              {
                "--rise": "-120px",
                animationDelay: `${-i * 0.52}s`,
              } as React.CSSProperties
            }
          />
        ))}
        <Ball x={86} y={214} r={14} fill="#C0222E">
          H⁺
        </Ball>
        <Ball x={200} y={196} r={14} fill="#C0222E">
          H⁺
        </Ball>
      </Beaker>
      <Tag x={40} y={57} wide={62}>
        H₂
      </Tag>
      <g transform="translate(286 130) scale(1.25)">
        <Meter x={0} y={0} on={on} from={-52} to={0} />
      </g>
      <g style={show(on, 1.2)}>
        <Tag x={286} y={214} wide={98} dark>
          0.00 V
        </Tag>
      </g>
      <g style={hide(on)}>
        <Tag x={286} y={214} wide={98}>
          ? V
        </Tag>
      </g>
    </Scene>
  );
}

/** Two marks on one scale, and the step between them. */
export function VoltStep({ on }: Props) {
  return (
    <Scene label="A scale with zinc at minus 0.76 volt and copper at plus 0.34 volt. The step between them is 1.10 volt.">
      <path
        d="M180 26V274"
        stroke={DARK}
        strokeWidth={8}
        strokeLinecap="round"
      />
      {[52, 86, 120, 154, 188, 222, 256].map((y) => (
        <path
          key={y}
          d={`M170 ${y}H190`}
          stroke={DARK}
          strokeWidth={4}
          strokeLinecap="round"
        />
      ))}
      <path
        d="M156 120H204"
        stroke={DARK}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <Word x={132} y={127} fill={DARK}>
        H₂ 0
      </Word>
      <g style={move(on, "translateY(6px)", "none")}>
        <rect x={204} y={57} width={134} height={50} rx={12} fill={COPPER} />
        <Word x={271} y={89} size={21}>
          Cu +0.34
        </Word>
      </g>
      <g style={move(on, "translateY(-44px)", "none")}>
        <rect x={204} y={182} width={134} height={50} rx={12} fill="#5B6B80" />
        <Word x={271} y={214} size={21}>
          Zn −0.76
        </Word>
      </g>
      <g style={show(on, 1.1)}>
        <Arrow from={[86, 204]} to={[86, 84]} color={DARK} size={8} />
        <Tag x={66} y={46} wide={104} dark>
          1.10 V
        </Tag>
      </g>
    </Scene>
  );
}

/** From lithium to fluorine. */
export function Ladder({ on }: Props) {
  const steps = [
    ["F₂", "#FFD23F", "+2.87"],
    ["Ag", "#E7ECF5", "+0.80"],
    ["Cu", COPPER, "+0.34"],
    ["H₂", "#fff", "0"],
    ["Zn", ZINC, "−0.76"],
    ["Li", "#FF8FA3", "−3.05"],
  ];
  return (
    <Scene label="A ladder from lithium at the bottom to fluorine at the top.">
      <path
        d="M126 14V286M234 14V286"
        stroke={EDGE}
        strokeWidth={8}
        strokeLinecap="round"
      />
      {steps.map(([name, color, volt], i) => (
        <g
          key={name}
          style={{
            ...move(on, "scale(.9)", "scale(1)", 0.3 + (5 - i) * 0.12),
            transformOrigin: `180px ${40 + i * 44}px`,
          }}
        >
          <rect
            x={112}
            y={22 + i * 44}
            width={136}
            height={34}
            rx={9}
            fill={color}
          />
          <Word x={146} y={46 + i * 44} fill={DARK}>
            {name}
          </Word>
          <Word x={206} y={45 + i * 44} size={17} fill={DARK}>
            {volt}
          </Word>
        </g>
      ))}
      <g style={show(on, 1.2)}>
        <Tag x={54} y={262} wide={92} dark>
          gives e⁻
        </Tag>
        <Tag x={308} y={40} wide={92}>
          takes e⁻
        </Tag>
        <Arrow from={[54, 232]} to={[54, 92]} size={7} />
      </g>
    </Scene>
  );
}

/** An iron nail in copper sulphate. */
export function Nail({ on }: Props) {
  return (
    <Scene label="An iron nail hangs in blue copper sulphate. It gets a copper coat and the blue colour fades.">
      <Beaker
        x={92}
        y={70}
        w={176}
        h={202}
        liquid="transparent"
        level={20}
        edge={DARK}
      >
        <rect
          x={97}
          y={112}
          width={166}
          height={155}
          rx={9}
          style={{
            fill: on ? "#B9E3D0" : "#1476E0",
            transition: `fill 1.6s ease ${on ? 0.7 : 0}s`,
          }}
        />
        <path
          d="M156 40H204V54H190V214L180 240L170 214V54H156Z"
          fill="#6A7282"
        />
        <path
          d="M167 118H193V214L180 244L167 214Z"
          fill="#C8571B"
          style={{
            clipPath: on ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
            transition: `clip-path 1.5s ease ${on ? 0.7 : 0}s`,
          }}
        />
        <g style={hide(on, 1)}>
          {[
            [124, 146],
            [234, 160],
            [122, 206],
            [238, 226],
            [146, 248],
          ].map(([x, y], i) => (
            <Ball
              key={i}
              x={x}
              y={y}
              r={13}
              fill={COPPER}
              className={css.bob}
            />
          ))}
        </g>
        <g style={show(on, 1.5)}>
          <Ball x={126} y={164} r={13} fill="#6A7282" className={css.bob} />
          <Ball x={236} y={196} r={13} fill="#6A7282" className={css.bob} />
        </g>
      </Beaker>
      <g style={show(on, 1.7)}>
        <Tag x={302} y={62} wide={104} dark>
          Cu coat
        </Tag>
      </g>
    </Scene>
  );
}

/** Copper ions run low and the needle goes down. */
export function LowIons({ on }: Props) {
  const ions = [
    [122, 168],
    [156, 186],
    [204, 170],
    [238, 190],
    [118, 222],
    [152, 242],
    [206, 240],
    [242, 236],
  ];
  return (
    <Scene label="Copper ions disappear from the solution. The needle of the voltmeter moves down a little.">
      <Wire d="M144 60H-360" on={false} />
      <Wire d="M216 60H282V112" on={false} />
      <g transform="translate(180 60) scale(1.18)">
        <Meter x={0} y={0} on={on} from={46} to={6} />
      </g>
      <Beaker x={84} y={126} w={192} h={146} liquid="#0E4F7A" level={118}>
        <Plate x={180} y={106} h={140} fill={COPPER} w={26} />
        <path d="M180 108V112H282" fill="none" stroke="#fff" strokeWidth={6} />
        {ions.map(([x, y], i) => (
          <g key={i} style={i % 4 ? hide(on, 0.6 + i * 0.07) : undefined}>
            <Ball
              x={x}
              y={y}
              r={14}
              fill="#FFB27A"
              ink={DARK}
              className={css.bob}
            >
              2+
            </Ball>
          </g>
        ))}
      </Beaker>
      <g style={show(on, 1.4)}>
        <Tag x={300} y={42} wide={104}>
          E drops
        </Tag>
      </g>
    </Scene>
  );
}

/** A battery that runs down to equilibrium. */
export function DeadBattery({ on }: Props) {
  return (
    <Scene label="A battery empties. In the end the balance is level and the voltage is zero.">
      <rect x={144} y={16} width={72} height={18} rx={7} fill={DARK} />
      <rect
        x={106}
        y={32}
        width={148}
        height={150}
        rx={22}
        fill="#fff"
        stroke={DARK}
        strokeWidth={8}
      />
      <g
        style={{
          ...move(on, "scaleY(1)", "scaleY(.1)"),
          transformOrigin: "180px 170px",
        }}
      >
        <rect
          x={118}
          y={44}
          width={124}
          height={126}
          rx={12}
          style={{
            fill: on ? "#E0262F" : "#20B26B",
            transition: `fill 1s ease ${on ? 0.6 : 0}s`,
          }}
        />
      </g>
      <g style={show(on, 1.1)}>
        <Word x={180} y={124} size={42} fill={DARK}>
          0 V
        </Word>
      </g>
      <g style={hide(on)}>
        <path d="M188 66L152 118H178L170 152L208 98H182Z" fill="#FFD23F" />
      </g>
      <path d="M180 236L158 278H202Z" fill={DARK} />
      <g
        style={{
          ...move(on, "rotate(13deg)", "rotate(0deg)"),
          transformOrigin: "180px 234px",
        }}
      >
        <path
          d="M70 234H290"
          stroke={DARK}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cx={92} cy={210} r={20} fill="#C0222E" />
        <circle cx={268} cy={210} r={20} fill="#1D4ED8" />
      </g>
    </Scene>
  );
}

/** Electricity pulls molten salt apart. */
export function MoltenSalt({ on }: Props) {
  return (
    <Scene label="A battery drives a current through molten sodium chloride. Sodium ions go to the cathode and chloride ions to the anode.">
      <Wire d="M146 48H112V132" on={on} />
      <Wire d="M248 132V48H214" on={on} />
      <rect x={144} y={26} width={72} height={44} rx={9} fill="#fff" />
      <Word x={162} y={56} size={26} fill="#1D4ED8">
        −
      </Word>
      <Word x={198} y={56} size={26} fill="#C0222E">
        +
      </Word>
      <Beaker x={62} y={116} w={236} h={156} liquid="#FF9F1C" level={122}>
        <Plate x={112} y={110} h={124} fill={DARK} w={20} />
        <Plate x={248} y={110} h={124} fill={DARK} w={20} />
        <g style={move(on, "none", "translateX(-56px)", 0.6)}>
          <Ball x={196} y={182} r={18} fill="#6D3FE0">
            Na⁺
          </Ball>
          <Ball x={208} y={236} r={18} fill="#6D3FE0">
            Na⁺
          </Ball>
        </g>
        <g style={move(on, "none", "translateX(56px)", 0.6)}>
          <Ball x={156} y={184} r={18} fill="#0E8F56">
            Cl⁻
          </Ball>
          <Ball x={164} y={238} r={18} fill="#0E8F56">
            Cl⁻
          </Ball>
        </g>
      </Beaker>
      <g style={show(on, 1.4)}>
        <Tag x={50} y={86} wide={78}>
          Na
        </Tag>
        <Tag x={312} y={86} wide={78} dark>
          Cl₂
        </Tag>
      </g>
    </Scene>
  );
}

/** The same charge lays down different masses. */
export function SameCharge({ on }: Props) {
  const piles = [
    [74, "Ag", "#E7ECF5", 150, "108 g"],
    [180, "Cu", COPPER, 66, "31.8 g"],
    [286, "Al", "#B8C4D6", 30, "9 g"],
  ] as const;
  return (
    <Scene label="One mole of electrons deposits 108 grams of silver, 31.8 grams of copper or 9 grams of aluminium.">
      <path
        d="M22 252H338"
        stroke={EDGE}
        strokeWidth={6}
        strokeLinecap="round"
      />
      {piles.map(([x, name, color, high, mass], i) => (
        <g key={name}>
          <rect
            x={x - 34}
            y={249 - high}
            width={68}
            height={high}
            rx={6}
            fill={color}
            style={{
              ...move(on, "scaleY(.12)", "scaleY(1)", 0.5 + i * 0.15),
              transformOrigin: `${x}px 249px`,
            }}
          />
          <Word x={x} y={284}>
            {name}
          </Word>
          <g style={show(on, 1.3 + i * 0.15)}>
            <Tag x={x} y={224 - high} wide={86} dark={i > 0}>
              {mass}
            </Tag>
          </g>
        </g>
      ))}
      <g style={hide(on)}>
        <Ball x={180} y={112} r={42} fill="#FFD23F" ink={DARK}>
          e⁻
        </Ball>
        <Word x={180} y={186}>
          1 mol each
        </Word>
      </g>
    </Scene>
  );
}

/** A dry cell cut open. */
export function InsideCell({ on }: Props) {
  return (
    <Scene label="A dry cell is cut open. A graphite rod stands in a black mix inside a zinc can.">
      <rect x={150} y={18} width={60} height={22} rx={7} fill="#D9DEE8" />
      <rect x={112} y={36} width={136} height={240} rx={16} fill={ZINC} />
      <rect x={124} y={56} width={112} height={208} rx={8} fill="#F4E4BC" />
      <rect x={136} y={66} width={88} height={186} rx={6} fill="#33363F" />
      <rect x={169} y={34} width={22} height={196} rx={6} fill="#777D8C" />
      <g style={move(on, "none", "translateX(-140px)", 0.4)}>
        <g
          style={{
            opacity: on ? 0 : 1,
            transition: `opacity .7s ease ${on ? 0.7 : 0}s`,
          }}
        >
          <rect
            x={112}
            y={36}
            width={136}
            height={240}
            rx={16}
            fill="#C0222E"
          />
          <rect x={112} y={36} width={136} height={70} fill="#FFC21F" />
          <Word x={180} y={184} size={34}>
            1.5 V
          </Word>
          <Word x={180} y={88} size={40} fill={DARK}>
            +
          </Word>
        </g>
      </g>
      <g style={show(on, 1.1)}>
        <path
          d="M118 234H88M210 190H262M190 110H262"
          stroke="#fff"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <Tag x={50} y={234} wide={78}>
          Zn −
        </Tag>
        <Tag x={304} y={110} wide={100} dark>
          C rod +
        </Tag>
        <Tag x={304} y={190} wide={86}>
          MnO₂
        </Tag>
      </g>
    </Scene>
  );
}

/** Both plates of a lead cell turn white. */
export function LeadPlates({ on }: Props) {
  const crust = (x: number) =>
    [0, 1, 2, 3, 4, 5].map((i) => (
      <rect
        key={i}
        x={x - 20 + (i % 2) * 5}
        y={122 + i * 21}
        width={34}
        height={17}
        rx={6}
        fill="#fff"
      />
    ));
  return (
    <Scene label="A lead cell gives current. Both plates get a white coat of lead sulphate.">
      <Wire d="M112 104V52H248V104" on={on} dot={DARK} color={DARK} />
      <Bulb x={180} y={56} on={on} size={0.86} />
      <rect
        x={56}
        y={92}
        width={248}
        height={184}
        rx={16}
        fill="#fff"
        fillOpacity={0.35}
        stroke={DARK}
        strokeWidth={7}
      />
      <rect
        x={62}
        y={124}
        width={236}
        height={146}
        rx={11}
        style={{
          fill: on ? "#D7ECFA" : "#7CC1EE",
          transition: `fill 1.5s ease ${on ? 0.6 : 0}s`,
        }}
      />
      <Plate x={112} y={100} h={154} fill="#6B7383" w={30} />
      <Plate x={248} y={100} h={154} fill="#5A2E12" w={30} />
      <g style={show(on, 1)}>
        {crust(115)}
        {crust(251)}
      </g>
      <g style={hide(on, 0.7)}>
        <Word x={112} y={192}>
          Pb
        </Word>
        <Word x={248} y={192} size={16}>
          PbO₂
        </Word>
      </g>
      <g style={show(on, 1.4)}>
        <Tag x={180} y={196} wide={90} dark>
          PbSO₄
        </Tag>
      </g>
    </Scene>
  );
}

/** Hydrogen and oxygen in, water out. */
export function FuelCell({ on }: Props) {
  return (
    <Scene label="Hydrogen enters on the left, oxygen on the right. Only water comes out and the bulb shines.">
      <Wire d="M126 104V58H234V104" on={on} />
      <Bulb x={180} y={62} on={on} size={0.86} />
      <rect x={76} y={104} width={208} height={150} rx={16} fill={GLASS} />
      <rect x={138} y={108} width={84} height={142} fill="#4FD0E0" />
      <rect x={112} y={106} width={28} height={146} fill={DARK} />
      <rect x={220} y={106} width={28} height={146} fill={DARK} />
      {[0, 1].map((side) =>
        [124, 152, 180, 208, 236].map((y, i) => (
          <circle
            key={`${side}${y}`}
            cx={(side ? 234 : 126) + (i % 2 ? 5 : -5)}
            cy={y}
            r={4}
            fill="#fff"
            opacity={0.75}
          />
        )),
      )}
      <rect
        x={76}
        y={104}
        width={208}
        height={150}
        rx={16}
        fill="none"
        stroke={EDGE}
        strokeWidth={6}
      />
      <g style={move(on, "translateX(-10px)", "translateX(26px)")}>
        <circle cx={40} cy={154} r={13} fill="#fff" />
        <circle cx={60} cy={154} r={13} fill="#fff" />
      </g>
      <Word x={50} y={192}>
        H₂
      </Word>

      <g style={move(on, "translateX(10px)", "translateX(-26px)")}>
        <circle cx={300} cy={154} r={15} fill="#FF6B5E" />
        <circle cx={322} cy={154} r={15} fill="#FF6B5E" />
      </g>
      <Word x={311} y={192}>
        O₂
      </Word>

      <g style={{ ...show(on, 1.2) }}>
        <path
          d="M180 252C190 266 194 272 194 279A14 14 0 0 1 166 279C166 272 170 266 180 252Z"
          fill="#8FE0FF"
        />
        <Tag x={256} y={278} wide={92}>
          water
        </Tag>
      </g>
    </Scene>
  );
}

/** One drop of water on iron. */
export function RustDrop({ on }: Props) {
  return (
    <Scene label="A drop of water lies on iron. Iron dissolves under the middle, and rust forms at the edge.">
      <rect x={20} y={176} width={320} height={96} rx={10} fill="#59606E" />
      <path d="M76 178C88 104 136 74 180 74S272 104 284 178Z" fill="#8FD6FF" />
      <path
        d="M112 142C122 118 138 104 156 98"
        fill="none"
        stroke="#fff"
        strokeWidth={7}
        strokeLinecap="round"
      />
      <g style={show(on, 0.5)}>
        <path d="M146 178Q180 218 214 178Z" fill="#8FD6FF" />
        <path
          d="M150 216Q112 236 92 194M210 216Q248 236 268 194"
          fill="none"
          stroke="#FFD23F"
          strokeWidth={12}
          className={css.flow}
        />
      </g>
      <g style={move(on, "translateY(34px)", "none", 0.5)}>
        <g style={show(on, 0.5)}>
          <Ball x={180} y={150} r={23} fill="#2E7D4F">
            Fe²⁺
          </Ball>
        </g>
      </g>
      <g style={show(on, 1.2)}>
        {[
          [66, 172, 15],
          [86, 166, 13],
          [48, 176, 10],
          [294, 172, 15],
          [274, 166, 13],
          [312, 176, 10],
        ].map(([x, y, r], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill={i % 2 ? "#B4491A" : "#D9662A"}
          />
        ))}
        <Tag x={64} y={126} wide={74}>
          rust
        </Tag>
        <Tag x={180} y={248} wide={92} dark>
          anode
        </Tag>
      </g>
      <Word x={300} y={62} fill={DARK}>
        O₂
      </Word>
      <circle cx={288} cy={86} r={11} fill="#C0222E" className={css.bob} />
      <circle cx={306} cy={86} r={11} fill="#C0222E" className={css.bob} />
      <g style={hide(on)}>
        <Word x={180} y={240}>
          iron
        </Word>
      </g>
    </Scene>
  );
}

/** Battery of the rack. It charges when the card is known. */
export function Battery({ full, color }: { full: boolean; color: string }) {
  return (
    <svg viewBox="0 0 24 38" className="h-full w-full" aria-hidden>
      <rect x={8.5} y={2} width={7} height={5} rx={1.5} fill="#3A3A44" />
      <rect
        x={4}
        y={6}
        width={16}
        height={29}
        rx={3.5}
        fill="#fff"
        stroke="#3A3A44"
        strokeWidth={2}
      />
      <rect
        x={6.5}
        y={8.5}
        width={11}
        height={24}
        rx={1.8}
        fill={color}
        style={{
          transform: full ? "scaleY(1)" : "scaleY(.18)",
          transformOrigin: "12px 32.5px",
          opacity: full ? 1 : 0.45,
          transition: "transform .6s cubic-bezier(.3,.8,.3,1.2), opacity .4s",
        }}
      />
    </svg>
  );
}

/** Two zinc half-cells with different concentrations. */
export const ZincCells = ({ on }: Props) => (
  <TwoBeakers on={on} words={["Zn, dilute", "Zn, strong"]} tag="until both are equal" />
);
