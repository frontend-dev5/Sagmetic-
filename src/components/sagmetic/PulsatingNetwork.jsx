
const nodes = [
  [80, 100], [190, 65], [300, 140], [420, 75], [540, 130],
  [660, 60], [790, 130], [910, 75], [1030, 145],
  [120, 260], [250, 220], [370, 300], [500, 235],
  [630, 290], [760, 220], [890, 300], [1010, 245],
  [70, 430], [210, 390], [340, 470], [470, 390],
  [600, 465], [730, 385], [860, 460], [1000, 400],
  [160, 560], [330, 550], [510, 550], [700, 550], [900, 550],
];

const connections = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [1, 10], [2, 10], [2, 11], [3, 11], [3, 12],
  [4, 12], [4, 13], [5, 13], [5, 14], [6, 14], [6, 15],
  [7, 15], [7, 16], [8, 16],
  [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16],
  [9, 17], [10, 18], [11, 18], [11, 19], [12, 19], [12, 20],
  [13, 20], [13, 21], [14, 21], [14, 22], [15, 22], [15, 23],
  [16, 23], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22],
  [22, 23], [23, 24],
  [17, 25], [18, 25], [18, 26], [19, 26], [19, 27],
  [20, 27], [21, 27], [21, 28], [22, 28], [23, 28], [23, 29],
];

export default function PulsatingNetwork() {
  return (
    <div className="pulsating-network">
      <svg
        viewBox="0 0 1100 620"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="nodeGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="lineGlow">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* Network connections */}
        <g className="network-lines">
          {connections.map(([start, end], index) => {
            const [x1, y1] = nodes[start];
            const [x2, y2] = nodes[end];

            return (
              <line
                key={index}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="network-line"
                style={{ animationDelay: `${index * 0.08}s` }}
              />
            );
          })}
        </g>

        {/* Moving light particles */}
        <g>
          {connections.filter((_, i) => i % 4 === 0).map(([start, end], index) => {
            const [x1, y1] = nodes[start];
            const [x2, y2] = nodes[end];

            return (
              <circle
                key={index}
                r="2"
                fill="#FF625C"
                filter="url(#lineGlow)"
              >
                <animateMotion
                  dur={`${3 + (index % 4)}s`}
                  repeatCount="indefinite"
                  begin={`${index * 0.35}s`}
                  path={`M ${x1} ${y1} L ${x2} ${y2}`}
                />
              </circle>
            );
          })}
        </g>

        {/* Pulsating nodes */}
        <g filter="url(#nodeGlow)">
          {nodes.map(([x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={index % 4 === 0 ? 4 : 2.8}
              className="network-node"
              style={{
                animationDelay: `${(index % 8) * 0.3}s`,
              }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
