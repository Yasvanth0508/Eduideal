import React from "react";
import {
  Arrow,
  Ball,
  Beaker,
  DARK,
  draw,
  Flame,
  motion as css,
  move,
  Scene,
  show,
  Tag,
  Word,
  type Props,
} from "@/components/flash-cards/deck/kit";

/* Drawings of the Chemical Kinetics cards. */

/** Clock whose hand turns when the card opens. The angles are in degrees. */
function Clock({
  x,
  y,
  size = 1,
  on,
  to,
}: {
  x: number;
  y: number;
  size?: number;
  on: boolean;
  to: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M-9-52H9M0-50V-40" stroke={DARK} strokeWidth={9} strokeLinecap="round" />
      <circle r={42} fill="#FFD23F" />
      <circle r={32} fill="#fff" />
      <path d="M0-28V-23M28 0H23M0 28V23M-28 0H-23" stroke={DARK} strokeWidth={4} strokeLinecap="round" />
      <g style={move(on, "rotate(0deg)", `rotate(${to}deg)`)}>
        <path d="M0 0V-20" stroke="#E0262F" strokeWidth={6} strokeLinecap="round" />
      </g>
      <circle r={5} fill={DARK} />
    </g>
  );
}
const axes = (color: string) => (
  <path
    d="M58 34V252H322M50 46 58 32 66 46M310 244 324 252 310 260"
    fill="none"
    stroke={color}
    strokeWidth={6}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

/** Balls of reactant turn into product while the clock runs. */
export function RateBeaker({ on }: Props) {
  const balls = [
    [64, 200],
    [102, 176],
    [146, 204],
    [80, 240],
    [122, 236],
    [164, 242],
    [62, 158],
    [162, 160],
  ];
  return (
    <Scene label="Balls of reactant R in a beaker turn into product P while a stopwatch runs.">
      <Beaker x={32} y={82} w={164} h={186} liquid="#3E8FD8" level={134}>
        {balls.map(([x, y], i) => (
          <g key={i} className={css.bob} style={{ animationDelay: `${-i * 0.5}s` }}>
            <Ball x={x} y={y} r={15} fill="#fff" ink={DARK}>
              R
            </Ball>
            {i % 3 !== 2 && (
              <g style={show(on, 0.7 + i * 0.12)}>
                <Ball x={x} y={y} r={15} fill="#FFB52E" ink={DARK}>
                  P
                </Ball>
              </g>
            )}
          </g>
        ))}
      </Beaker>
      <Clock x={274} y={124} size={1.25} on={on} to={240} />
      <g style={show(on, 1.3)}>
        <Tag x={274} y={222} wide={96}>
          R → P
        </Tag>
      </g>
    </Scene>
  );
}

/** A chord of the curve and its tangent. */
export function CurveSlopes({ on }: Props) {
  return (
    <Scene label="A falling curve of concentration against time. A line through two points shows the average rate. The tangent shows the rate at one moment.">
      {axes(DARK)}
      <path d="M58 56C84 176 170 226 310 234" fill="none" stroke={DARK} strokeWidth={7} strokeLinecap="round" />
      <path d="M76 98 236 238" stroke="#1560C2" strokeWidth={6} strokeLinecap="round" style={draw(on, 214, 0.5)} />
      <circle cx={85} cy={121} r={9} fill="#1560C2" />
      <circle cx={217} cy={224} r={9} fill="#1560C2" />
      <path d="M92 138 190 232" stroke="#D0211C" strokeWidth={6} strokeLinecap="round" style={draw(on, 136, 1)} transform="translate(-6 -2)" />
      <circle cx={134} cy={183} r={9} fill="#D0211C" />
      <g style={show(on, 1.1)}>
        <Tag x={208} y={92} wide={104} dark>
          average
        </Tag>
        <Tag x={244} y={136} wide={148}>
          one moment
        </Tag>
      </g>
      <Word x={28} y={70} size={20} fill={DARK}>
        [R]
      </Word>
      <Word x={316} y={286} size={20} fill={DARK}>
        t
      </Word>
    </Scene>
  );
}

/** A lump falls into small pieces, so more surface is free. */
export function LumpToPowder({ on }: Props) {
  return (
    <Scene label="A solid block breaks into nine small cubes with more surface.">
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2].map((column) => {
          const spread = `translate(${(column - 1) * 40}px, ${(row - 1) * 34}px)`;
          return (
            <g key={`${row}-${column}`} style={move(on, "none", spread, 0.5)}>
              <rect
                x={122 + column * 39}
                y={82 + row * 39}
                width={39}
                height={39}
                rx={5}
                fill={(row + column) % 2 ? "#F2A65A" : "#FFC98B"}
                stroke="#3B2110"
                strokeWidth={4}
              />
            </g>
          );
        }),
      )}
      <g style={show(!on, 0)}>
        <Tag x={180} y={248} wide={92}>
          lump
        </Tag>
      </g>
      <g style={show(on, 1.2)}>
        <Tag x={180} y={276} wide={152} dark>
          faster!
        </Tag>
      </g>
    </Scene>
  );
}

/** Twice the concentration, four times the rate. */
export function DoubleAndRate({ on }: Props) {
  const bar = (x: number, height: number, grown: number, fill: string) => (
    <g>
      <rect
        x={x}
        y={236 - grown}
        width={70}
        height={grown}
        rx={8}
        fill={fill}
        style={{
          ...move(on, `scaleY(${height / grown})`, "scaleY(1)"),
          transformOrigin: `${x + 35}px 236px`,
        }}
      />
    </g>
  );
  return (
    <Scene label="Two bars. When the concentration doubles, the rate of a second order reaction becomes four times as large.">
      {bar(76, 46, 92, "#FFD23F")}
      {bar(214, 46, 184, "#6EE7C0")}
      <path d="M44 238H316" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <Word x={111} y={268} size={22}>
        [A]
      </Word>
      <Word x={249} y={268} size={22}>
        rate
      </Word>
      <g style={show(on, 1.1)}>
        <Tag x={111} y={116} wide={62}>
          × 2
        </Tag>
        <Tag x={249} y={28} wide={62}>
          × 4
        </Tag>
        <Word x={150} y={62} size={20}>
          order 2
        </Word>
      </g>
    </Scene>
  );
}

/** A lock that only heat can turn. */
export function KeyOfHeat({ on }: Props) {
  return (
    <Scene label="A large letter k on a dial. More concentration leaves it where it is. Heat turns it up.">
      <circle cx={180} cy={132} r={92} fill="#0B514C" />
      <path d="M112 184A85 85 0 1 1 248 184" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={14} strokeLinecap="round" />
      <path d="M112 184A85 85 0 1 1 248 184" fill="none" stroke="#FFD23F" strokeWidth={14} strokeLinecap="round" style={draw(on, 420, 0.6)} />
      <Word x={180} y={158} size={92}>
        k
      </Word>
      <Flame x={180} y={272} size={1.1} />
      <g style={show(on, 1.2)}>
        <Tag x={72} y={262} wide={112}>
          heat: yes
        </Tag>
        <Tag x={280} y={262} wide={134} dark>
          amount: no
        </Tag>
      </g>
    </Scene>
  );
}

/** One, two and three particles meet. */
export function OneTwoThree({ on }: Props) {
  const meet = (from: string, to = "none") => move(on, from, to, 0.5);
  return (
    <Scene label="One particle alone, two particles that collide and three particles that collide.">
      {[60, 146, 232].map((y, i) => (
        <g key={y}>
          <circle cx={46} cy={y} r={25} fill={DARK} />
          <Word x={46} y={y + 9} size={26}>
            {String(i + 1)}
          </Word>
        </g>
      ))}
      <Ball x={196} y={60} r={25} fill="#fff" className={css.bob} />
      <Ball x={176} y={146} r={25} fill="#fff" style={meet("translateX(-50px)")} />
      <Ball x={220} y={146} r={25} fill="#FFD23F" style={meet("translateX(66px)")} />
      <Ball x={172} y={240} r={23} fill="#fff" style={meet("translateX(-48px)")} />
      <Ball x={222} y={240} r={23} fill="#fff" style={meet("translateX(66px)")} />
      <Ball x={197} y={204} r={23} fill="#FFD23F" style={meet("translateY(-14px)")} />
      <g style={show(on, 1.3)}>
        {[60, 146, 232].map((y, i) => (
          <Tag key={y} x={306} y={y} wide={62}>
            {["uni", "bi", "tri"][i]}
          </Tag>
        ))}
      </g>
    </Scene>
  );
}

/** A narrow gate on a wide road. */
export function NarrowGate({ on }: Props) {
  return (
    <Scene label="Many balls wait before a narrow gate. Behind the gate the road is wide and free.">
      <path d="M12 74H138Q160 74 160 118V126H204V118Q204 74 226 74H348V226H226Q204 226 204 182V174H160V182Q160 226 138 226H12Z" fill="#3A4668" />
      <path d="M12 74H138Q160 74 160 126H204Q204 74 226 74H348M12 226H138Q160 226 160 174H204Q204 226 226 226H348" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      {[
        [38, 106],
        [76, 100],
        [114, 108],
        [46, 150],
        [88, 146],
        [128, 150],
        [36, 194],
        [78, 194],
        [116, 192],
      ].map(([x, y], i) => (
        <Ball key={i} x={x} y={y} r={15} fill="#FFB52E" className={css.bob} style={{ animationDelay: `${-i * 0.4}s` }} />
      ))}
      <Ball x={182} y={150} r={15} fill="#FFB52E" style={move(on, "translateX(-10px)", "translateX(128px)", 0.5)} />
      <g style={show(on, 1)}>
        <Ball x={254} y={150} r={15} fill="#FFB52E" />
        <Tag x={82} y={42} wide={104}>
          1: slow
        </Tag>
        <Tag x={284} y={42} wide={96} dark>
          2: fast
        </Tag>
      </g>
      <Word x={182} y={270} size={21}>
        the gate sets the speed
      </Word>
    </Scene>
  );
}

/** Three candles lose the same height every hour. */
export function SteadyCandles({ on }: Props) {
  return (
    <Scene label="Three candles stand in a row. Each one is shorter than the last by the same amount.">
      <path d="M36 254H324" stroke={DARK} strokeWidth={7} strokeLinecap="round" />
      {[0, 1, 2].map((i) => {
        const height = 156 - i * 48;
        const x = 66 + i * 90;
        return (
          <g key={x}>
            <g style={move(on, `translateY(${-i * 48}px)`, "none", 0.4 + i * 0.2)}>
              <path d={`M${x + 24} ${250 - height}V${236 - height}`} stroke={DARK} strokeWidth={5} />
              <Flame x={x + 23} y={238 - height} size={0.72} />
            </g>
            <rect
              x={x}
              y={250 - height}
              width={48}
              height={height}
              rx={6}
              fill="#E4572E"
              style={{
                ...move(on, `scaleY(${156 / height})`, "scaleY(1)", 0.4 + i * 0.2),
                transformOrigin: `${x}px 250px`,
              }}
            />
          </g>
        );
      })}
      <g style={show(on, 1.4)}>
        <path d="M118 98H150M208 146H240" stroke={DARK} strokeWidth={5} strokeDasharray="2 9" strokeLinecap="round" />
        <Tag x={272} y={44} wide={148} dark>
          same loss
        </Tag>
      </g>
      {[0, 1, 2].map((i) => (
        <Word key={i} x={90 + i * 90} y={284} size={20} fill={DARK}>
          {`${i} h`}
        </Word>
      ))}
    </Scene>
  );
}

/** ln [R] against time is a straight line. */
export function LogLine({ on }: Props) {
  return (
    <Scene label="A graph of the natural logarithm of concentration against time. The points lie on a straight falling line.">
      {axes("#fff")}
      <path d="M58 66 296 226" stroke="#FFD23F" strokeWidth={8} strokeLinecap="round" style={draw(on, 288, 0.5)} />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={88 + i * 60} cy={86 + i * 40.3} r={10} fill="#fff" />
      ))}
      <g style={show(on, 1.2)}>
        <Tag x={236} y={92} wide={142}>
          slope = −k
        </Tag>
      </g>
      <Word x={36} y={24} size={21}>
        ln [R]
      </Word>
      <Word x={318} y={284} size={21}>
        t
      </Word>
    </Scene>
  );
}

/** Half of the rest goes in every half-life. */
export function Halving({ on }: Props) {
  return (
    <Scene label="Four bars. Each one is half as high as the bar before.">
      <path d="M30 240H332" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      {[176, 88, 44, 22].map((height, i) => (
        <g key={height}>
          <rect
            x={46 + i * 72}
            y={236 - height}
            width={52}
            height={height}
            rx={7}
            fill={["#FFD23F", "#FFE07A", "#FFEBA8", "#FFF5D3"][i]}
            style={{
              ...move(on, `scaleY(${176 / height})`, "scaleY(1)", 0.4 + i * 0.2),
              transformOrigin: `${46 + i * 72}px 236px`,
            }}
          />
          <g style={show(on, 1.2)}>
            <Word x={72 + i * 72} y={224 - height} size={24}>
              {["1", "½", "¼", "⅛"][i]}
            </Word>
          </g>
          <Word x={72 + i * 72} y={270} size={19}>
            {["start", "1", "2", "3"][i]}
          </Word>
        </g>
      ))}
      <g style={show(on, 1.4)}>
        <Tag x={252} y={62} wide={138}>
          half-lives
        </Tag>
      </g>
    </Scene>
  );
}

/** One ester molecule in a crowd of water. */
export function WaterCrowd({ on }: Props) {
  const water = Array.from({ length: 24 }, (_, i) => [
    42 + (i % 6) * 55 + (Math.floor(i / 6) % 2) * 6,
    52 + Math.floor(i / 6) * 62,
  ]);
  return (
    <Scene label="One molecule A stands in a crowd of water molecules. One water molecule reacts and the crowd looks the same.">
      {water.map(([x, y], i) =>
        i === 14 ? null : (
          <g key={i} className={css.bob} style={{ animationDelay: `${-i * 0.35}s` }}>
            <g style={i === 15 ? move(on, "none", "translate(-13px,-4px)", 0.5) : undefined}>
              <circle cx={x} cy={y} r={14} fill="#1560C2" />
              <circle cx={x - 13} cy={y + 9} r={7} fill="#fff" />
              <circle cx={x + 13} cy={y + 9} r={7} fill="#fff" />
            </g>
          </g>
        ),
      )}
      <Ball x={150} y={176} r={27} fill="#E0347D">
        A
      </Ball>
      <g style={show(on, 1.2)}>
        <Tag x={180} y={280} wide={226} dark>
          water: still plenty
        </Tag>
      </g>
    </Scene>
  );
}

/** Cold and slow, hot and quick. */
export function ColdAndHot({ on }: Props) {
  const tube = (x: number, height: number, fill: string) => (
    <g>
      <path d={`M${x - 15} 58A15 15 0 0 1 ${x + 15} 58V186A28 28 0 1 1 ${x - 15} 186Z`} fill="#fff" />
      <circle cx={x} cy={210} r={19} fill={fill} />
      <rect
        x={x - 6}
        y={210 - height}
        width={12}
        height={height}
        rx={6}
        fill={fill}
        style={{
          ...move(on, `scaleY(${44 / height})`, "scaleY(1)"),
          transformOrigin: `${x}px 210px`,
        }}
      />
    </g>
  );
  return (
    <Scene label="A cold thermometer beside a slow clock and a hot thermometer beside a quick clock.">
      {tube(52, 44, "#38A3F1")}
      {tube(222, 146, "#FF9F1C")}
      <Clock x={122} y={138} size={0.86} on={on} to={30} />
      <Clock x={298} y={138} size={0.86} on={on} to={330} />
      <g style={show(on, 1.1)}>
        <Tag x={122} y={58} wide={100}>
          10 days
        </Tag>
        <Tag x={298} y={58} wide={100} dark>
          12 min
        </Tag>
      </g>
      <Word x={86} y={276} size={23}>
        0 °C
      </Word>
      <Word x={262} y={276} size={23}>
        50 °C
      </Word>
    </Scene>
  );
}

/** k climbs quickly with temperature. */
export function ClimbingK({ on }: Props) {
  return (
    <Scene label="A graph of the rate constant against temperature. The curve is flat at first and then climbs steeply.">
      {axes(DARK)}
      <path d="M66 240C180 236 236 190 262 60" fill="none" stroke="#B3134F" strokeWidth={9} strokeLinecap="round" style={draw(on, 300, 0.4)} />
      <Word x={34} y={52} size={26} fill={DARK}>
        k
      </Word>
      <Word x={316} y={288} size={26} fill={DARK}>
        T
      </Word>
      <Flame x={256} y={246} size={0.9} />
      <Flame x={290} y={246} size={1.2} />
      <g style={show(on, 1.2)}>
        <Tag x={146} y={104} wide={144} dark>
          hot: big k
        </Tag>
      </g>
    </Scene>
  );
}

const PEAK = "M20 214H76C126 214 128 74 180 74S234 244 284 244H340";

/** A ball needs energy to get over the hill. */
export function EnergyHill({ on }: Props) {
  return (
    <Scene label="A ball goes from the reactants over a hill to the products. The height of the hill is the activation energy.">
      <path d={`${PEAK}V300H20Z`} fill="#4C45B8" />
      <path d={PEAK} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
      <path d="M70 214H172" stroke="#fff" strokeOpacity={0.6} strokeWidth={4} strokeDasharray="3 10" strokeLinecap="round" />
      <g style={move(on, "translate(48px,195px)", "translate(180px,54px)", 0.5)}>
        <Ball r={18} fill="#FFB52E" />
      </g>
      <g style={show(on, 1.2)}>
        <Arrow from={[180, 206]} to={[180, 92]} color="#6EE7C0" size={7} />
        <Tag x={226} y={156} wide={56}>
          Eₐ
        </Tag>
        <Tag x={296} y={50} wide={108} dark>
          product
        </Tag>
        <Arrow from={[212, 52]} to={[236, 52]} size={5} />
      </g>
      <Word x={70} y={268} size={18}>
        reactant
      </Word>
    </Scene>
  );
}

/** The catalyst opens a lower path. */
export function LowerPath({ on }: Props) {
  return (
    <Scene label="Two hills on one road. The path with a catalyst is much lower than the path without it.">
      <path d="M20 222H76C126 222 128 48 180 48S234 248 284 248H340V300H20Z" fill="#5CC98A" />
      <path d="M20 222H76C126 222 128 48 180 48S234 248 284 248H340" fill="none" stroke={DARK} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" />
      <path d="M20 222H76C126 222 138 146 180 146S234 248 284 248H340" fill="none" stroke="#C2186B" strokeWidth={9} strokeLinecap="round" style={draw(on, 430, 0.4)} />
      <g style={move(on, "translate(46px,200px)", "translate(180px,123px)", 0.6)}>
        <Ball r={17} fill="#FFB52E" />
      </g>
      <g style={show(on, 1.2)}>
        <Tag x={284} y={164} wide={128} dark>
          easy path
        </Tag>
        <Tag x={282} y={62} wide={128}>
          hard path
        </Tag>
      </g>
    </Scene>
  );
}

/** Stopwatch of the rack. It fills when the card is known. */
export function Stopwatch({ full, color }: { full: boolean; color: string }) {
  return (
    <svg viewBox="0 0 24 38" className="h-full w-full" aria-hidden>
      <path d="M8.500 6H15.500M12 6V12" stroke="#3A3A44" strokeWidth={2.600} strokeLinecap="round" />
      <circle cx={12} cy={23} r={10} fill="#fff" />
      <circle
        cx={12}
        cy={23}
        r={8.500}
        fill={color}
        style={{
          transform: full ? "scale(1)" : "scale(.38)",
          transformOrigin: "12px 23px",
          opacity: full ? 1 : 0.5,
          transition: "transform .6s cubic-bezier(.3,.8,.3,1.2), opacity .4s",
        }}
      />
      <circle cx={12} cy={23} r={10} fill="none" stroke="#3A3A44" strokeWidth={2} />
    </svg>
  );
}
