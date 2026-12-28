import React from "react";
import {
  Arrow,
  Ball,
  Beaker,
  DARK,
  EDGE,
  Flame,
  GLASS,
  motion as css,
  move,
  Scene,
  show,
  Tag,
  Word,
  type Props,
} from "@/components/flash-cards/deck/kit";

/* Drawings of the Solutions cards. */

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

/** Salt water has one phase. Oil stays apart. */
export function OnePhase({ on }: Props) {
  const mixed = [
    [58, 172],
    [88, 206],
    [122, 180],
    [64, 236],
    [104, 246],
    [134, 226],
    [92, 152],
  ];
  return (
    <Scene label="Salt spreads evenly in the left glass. Oil floats on water in the right glass.">
      <Beaker x={34} y={78} w={122} h={196} liquid="#8FD3FF" level={138}>
        {mixed.map(([x, y], i) => (
          <Ball
            key={i}
            x={x}
            y={y}
            r={8}
            fill="#fff"
            style={move(
              on,
              `translate(${(94 - x) * 0.72}px,${(250 - y) * 0.9}px)`,
              "none",
            )}
          />
        ))}
      </Beaker>
      <Beaker x={204} y={78} w={122} h={196} liquid="#8FD3FF" level={138}>
        <rect x={209} y={136} width={112} height={48} fill="#FFC83D" />
        {[232, 262, 294].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={198 + i * 9}
            r={9 - i * 2}
            fill="#FFC83D"
          />
        ))}
      </Beaker>
      <g style={show(on, 1.1)}>
        <Tag x={95} y={48} wide={104}>
          1 phase
        </Tag>
        <Tag x={265} y={48} wide={112} dark>
          2 phases
        </Tag>
      </g>
    </Scene>
  );
}

/** Gold with some copper atoms in it. */
export function GoldRing({ on }: Props) {
  return (
    <Scene label="A gold ring. A magnifier shows copper atoms among the gold atoms.">
      <circle
        cx={132}
        cy={184}
        r={70}
        fill="none"
        stroke="#FFC83D"
        strokeWidth={26}
      />
      <circle
        cx={132}
        cy={184}
        r={78}
        fill="none"
        stroke="#FFE59A"
        strokeWidth={5}
      />
      <path d="M100 92L132 62L164 92L132 122Z" fill="#BDEBFF" />
      <path d="M100 92H164L132 122Z" fill="#7FD0F5" />
      <g
        style={{
          ...move(on, "scale(0)", "scale(1)"),
          transformOrigin: "198px 176px",
        }}
      >
        <path
          d="M205 172L240 140"
          stroke="#fff"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <circle cx={266} cy={112} r={74} fill="#fff" />
        {[-1, 0, 1, 2].map((row) =>
          [-1, 0, 1, 2].map((col) => {
            const x = 251 + col * 29 + (row % 2 ? 8 : 0);
            const y = 98 + row * 28;
            const far = Math.hypot(x - 266, y - 112);
            const copper = (row + 2 * col + 6) % 5 === 0;
            return far < 58 ? (
              <circle
                key={`${row}${col}`}
                cx={x}
                cy={y}
                r={14}
                fill={copper ? "#C4622D" : "#FFC83D"}
              />
            ) : null;
          }),
        )}
      </g>
      <g style={show(on, 1.2)}>
        <Tag x={280} y={222} wide={136}>
          gold + copper
        </Tag>
      </g>
    </Scene>
  );
}

/** A scale with 5 g of salt and 95 g of water. */
export function Scale({ on }: Props) {
  return (
    <Scene label="A beaker stands on a scale. When five grams of salt are added to ninety five grams of water, the scale shows one hundred grams.">
      <Beaker
        x={118}
        y={62}
        w={124}
        h={128}
        liquid="#3FA9E8"
        level={84}
        edge={DARK}
      />
      <g style={move(on, "translateY(-14px)", "translateY(104px)", 0.4)}>
        {[
          [164, 46],
          [182, 40],
          [198, 48],
          [174, 58],
          [190, 60],
        ].map(([x, y], i) => (
          <rect
            key={i}
            x={x - 7}
            y={y - 7}
            width={14}
            height={14}
            rx={3}
            fill="#fff"
            stroke={DARK}
            strokeWidth={3}
          />
        ))}
      </g>
      <rect x={78} y={194} width={204} height={16} rx={8} fill={DARK} />
      <path d="M100 210H260L276 276H84Z" fill="#2B4B12" />
      <rect x={122} y={226} width={116} height={36} rx={8} fill="#D9FF9F" />
      <Word x={180} y={252} size={24} fill={DARK} style={{ ...show(!on, 0) }}>
        95 g
      </Word>
      <Word x={180} y={252} size={24} fill={DARK} style={show(on, 1.1)}>
        100 g
      </Word>
      <g style={show(on, 1.4)}>
        <Tag x={302} y={112} wide={78} dark>
          5 %
        </Tag>
      </g>
      <Tag x={66} y={56} wide={96}>
        5 g salt
      </Tag>
    </Scene>
  );
}

/** One red drop in a field of many. */
export function OneInMillion({ on }: Props) {
  return (
    <Scene label="A field of many pale dots. A lens finds the single red one.">
      {Array.from({ length: 11 }, (_, row) =>
        Array.from({ length: 15 }, (_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={26 + col * 22}
            cy={38 + row * 22}
            r={6}
            fill={row === 6 && col === 9 ? "#FF4D4D" : "#5FA8E8"}
          />
        )),
      )}
      <g style={move(on, "translate(-150px,-96px)", "none", 0.4)}>
        <path
          d="M252 198L294 244"
          stroke="#fff"
          strokeWidth={15}
          strokeLinecap="round"
        />
        <circle
          cx={224}
          cy={170}
          r={46}
          fill="#0A4A8F"
          stroke="#fff"
          strokeWidth={9}
        />
        <g style={show(on, 1.1)}>
          <circle cx={224} cy={170} r={19} fill="#FF4D4D" />
        </g>
      </g>
      <g style={show(on, 1.4)}>
        <Tag x={86} y={262} wide={132}>
          1 mg in 1 kg
        </Tag>
      </g>
    </Scene>
  );
}

/** Ten balls: three of A and seven of B. */
export function TenBalls({ on }: Props) {
  const mixed = [
    [96, 84],
    [146, 72],
    [204, 88],
    [258, 78],
    [120, 138],
    [178, 132],
    [238, 140],
    [92, 192],
    [160, 194],
    [222, 200],
  ];
  const isA = (i: number) => i === 2 || i === 4 || i === 9;
  let a = 0;
  let b = 0;
  return (
    <Scene label="Ten balls lie mixed. They sort into three of kind A and seven of kind B.">
      {mixed.map(([x, y], i) => {
        const first = isA(i);
        const k = first ? a++ : b++;
        const tx = first ? 72 : 152 + (k % 4) * 46;
        const ty = first ? 72 + k * 50 : 96 + Math.floor(k / 4) * 50;
        return (
          <Ball
            key={i}
            x={x}
            y={y}
            r={21}
            fill={first ? "#FFC83D" : "#fff"}
            ink={DARK}
            style={move(on, "none", `translate(${tx - x}px,${ty - y}px)`)}
          >
            {first ? "A" : "B"}
          </Ball>
        );
      })}
      <g style={show(on, 1.2)}>
        <path
          d="M112 46V206"
          stroke="#fff"
          strokeOpacity={0.5}
          strokeWidth={4}
          strokeDasharray="2 12"
          strokeLinecap="round"
        />
        <Tag x={72} y={244} wide={76} dark>
          0.3
        </Tag>
        <Tag x={221} y={244} wide={76}>
          0.7
        </Tag>
        <Word x={146} y={252} size={28}>
          +
        </Word>
        <Word x={302} y={252} size={28}>
          = 1
        </Word>
      </g>
    </Scene>
  );
}

/** Sulphuric acid lets two protons go. */
export function TwoProtons({ on }: Props) {
  return (
    <Scene label="One sulphuric acid particle gives away two protons.">
      <path
        d="M116 150H244"
        stroke={DARK}
        strokeWidth={9}
        strokeLinecap="round"
        style={{
          opacity: on ? 0 : 1,
          transition: `opacity .3s ease ${on ? 0.5 : 0}s`,
        }}
      />
      <Ball x={180} y={150} r={54} fill="#FFD23F" ink={DARK}>
        SO₄
      </Ball>
      <Ball
        x={102}
        y={150}
        r={29}
        fill="#fff"
        ink={DARK}
        style={move(on, "none", "translate(-46px,-78px)")}
      >
        H
      </Ball>
      <Ball
        x={258}
        y={150}
        r={29}
        fill="#fff"
        ink={DARK}
        style={move(on, "none", "translate(46px,-78px)")}
      >
        H
      </Ball>
      <g style={show(on, 1.2)}>
        <Ball x={82} y={48} r={13} fill="#C0222E">
          +
        </Ball>
        <Ball x={330} y={48} r={13} fill="#C0222E">
          +
        </Ball>
        <Ball x={222} y={108} r={17} fill="#1D4ED8">
          2−
        </Ball>
        <Tag x={180} y={248} wide={140} dark>
          1 M = 2 N
        </Tag>
      </g>
    </Scene>
  );
}

/** Crystals at the bottom: some leave, some come back. */
export function Balance({ on }: Props) {
  const cubes = [
    [120, 246],
    [146, 250],
    [172, 246],
    [198, 250],
    [224, 246],
    [158, 226],
    [186, 228],
  ];
  return (
    <Scene label="Crystals lie at the bottom of a full solution. One arrow goes up and one arrow of the same size goes down.">
      <Beaker
        x={84}
        y={42}
        w={192}
        h={228}
        liquid="#1FA99A"
        level={184}
        edge={DARK}
      >
        {[
          [112, 132],
          [150, 112],
          [214, 122],
          [246, 154],
          [108, 180],
          [250, 200],
        ].map(([x, y], i) => (
          <Ball key={i} x={x} y={y} r={8} fill="#fff" className={css.bob} />
        ))}
        {cubes.map(([x, y], i) => (
          <rect
            key={i}
            x={x - 12}
            y={y - 10}
            width={24}
            height={20}
            rx={4}
            fill="#fff"
            stroke="#0B5B54"
            strokeWidth={3}
          />
        ))}
        <g style={show(on, 0.7)}>
          <Arrow from={[156, 206]} to={[156, 142]} size={9} />
          <Arrow from={[204, 142]} to={[204, 206]} color={DARK} size={9} />
        </g>
      </Beaker>
      <g style={show(on, 1.2)}>
        <Tag x={180} y={36} wide={128} dark>
          same speed
        </Tag>
      </g>
    </Scene>
  );
}

/** Hot tea takes sugar. A dissolving that gives heat out does the opposite. */
export function HotTea({ on }: Props) {
  return (
    <Scene label="Sugar falls into a hot cup of tea. Two arrows show that solubility goes up when heat is taken in and down when heat is given out.">
      <path
        d="M96 132H246V190Q246 244 196 244H146Q96 244 96 190Z"
        fill="#fff"
      />
      <path
        d="M246 150H262Q286 150 286 176T258 204H244"
        fill="none"
        stroke="#fff"
        strokeWidth={13}
        strokeLinecap="round"
      />
      <ellipse cx={171} cy={134} rx={74} ry={15} fill="#C9742B" />
      <path
        d="M70 262H272"
        stroke="#FFD9A8"
        strokeWidth={12}
        strokeLinecap="round"
      />
      <g
        style={{
          opacity: on ? 0 : 1,
          transition: `opacity .4s ease ${on ? 0.4 : 0}s`,
        }}
      >
        <g transform="rotate(12 170 62)">
          <rect x={150} y={44} width={38} height={38} rx={7} fill="#fff" />
        </g>
        {[120, 222].map((x, i) => (
          <path
            key={x}
            d={`M${x} 104q-10-12 0-24t0-24`}
            fill="none"
            stroke="#fff"
            strokeWidth={7}
            strokeLinecap="round"
            className={css.vapour}
            style={{ animationDelay: `${-i * 1.2}s` }}
          />
        ))}
      </g>
      <g style={show(on, 0.8)}>
        <Tag x={92} y={36} wide={132}>
          takes heat in
        </Tag>
        <Arrow from={[92, 106]} to={[92, 64]} color="#8CF0A8" size={9} />
        <Tag x={262} y={36} wide={142} dark>
          gives heat out
        </Tag>
        <Arrow from={[262, 64]} to={[262, 106]} color="#FF9C8F" size={9} />
      </g>
    </Scene>
  );
}

/** A diver goes up, and bubbles form. */
export function Diver({ on }: Props) {
  return (
    <Scene label="A diver rises quickly to the surface and gas bubbles appear.">
      <path
        d="M-360 58q22-14 45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0t45 0V620H-360Z"
        fill="#0E6E96"
      />
      <path
        d="M-360 200q30-14 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0V620H-360Z"
        fill="#0A4E70"
      />
      <path
        d="M30 300q8-34-4-58M44 300q-6-26 8-46"
        fill="none"
        stroke="#2FB68A"
        strokeWidth={9}
        strokeLinecap="round"
      />
      <g style={move(on, "translateY(62px)", "translateY(-34px)", 0.4)}>
        <g transform="translate(180 150) rotate(-24)">
          <rect x={-40} y={-32} width={56} height={18} rx={9} fill="#FFC83D" />
          <rect x={-46} y={-14} width={86} height={32} rx={16} fill="#1B1B24" />
          <circle cx={56} cy={0} r={21} fill="#FFD9BF" />
          <rect
            x={52}
            y={-11}
            width={26}
            height={17}
            rx={7}
            fill="#7FE3FF"
            stroke="#1B1B24"
            strokeWidth={4}
          />
          <path
            d="M-44-2L-92-14L-86 8L-44 8M-44 10L-90 24L-78 36L-38 18"
            fill="#F0423C"
          />
          <path
            d="M14 14L36 42"
            stroke="#1B1B24"
            strokeWidth={13}
            strokeLinecap="round"
          />
        </g>
        <g style={show(on, 0.9)}>
          {[
            [142, 156, 7],
            [160, 144, 6],
            [178, 160, 8],
            [194, 140, 6],
            [168, 166, 5],
          ].map(([x, y, r], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill="#fff"
              className={css.bob}
              style={{ animationDelay: `${-i * 0.7}s` }}
            />
          ))}
        </g>
      </g>
      <g style={show(on, 1.4)}>
        <Tag x={284} y={236} wide={122}>
          N₂ bubbles
        </Tag>
      </g>
    </Scene>
  );
}

/** Two drops: acetone is gone first. */
export function TwoDrops({ on }: Props) {
  const drop = "M0-46C24-16 36 2 36 20A36 36 0 0 1-36 20C-36 2-24-16 0-46Z";
  return (
    <Scene label="A drop of acetone disappears quickly. The drop of water stays.">
      <g transform="translate(98 158)">
        <g
          style={{
            ...move(on, "scale(1)", "scale(.32)", 0.7),
            transformOrigin: "0px 56px",
          }}
        >
          <path d={drop} fill="#E4572E" />
        </g>
      </g>
      <g transform="translate(262 158)">
        <path d={drop} fill="#1C7ED6" />
        <path
          d="M-18 22A18 18 0 0 0-2 38"
          fill="none"
          stroke="#fff"
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>
      <path
        d="M36 222H324"
        stroke={DARK}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <g style={show(on, 0.7)}>
        {[
          [62, 128],
          [92, 98],
          [124, 130],
          [76, 68],
          [118, 62],
          [100, 154],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={9}
            fill="#E4572E"
            className={css.vapour}
            style={{ animationDelay: `${-i * 0.5}s` }}
          />
        ))}
        <circle cx={262} cy={84} r={9} fill="#1C7ED6" className={css.vapour} />
      </g>
      <Word x={98} y={256} fill={DARK}>
        acetone
      </Word>
      <Word x={262} y={256} fill={DARK}>
        water
      </Word>
      <g style={show(on, 1.4)}>
        <Tag x={98} y={28} wide={92} dark>
          high p
        </Tag>
        <Tag x={262} y={28} wide={84}>
          low p
        </Tag>
      </g>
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
