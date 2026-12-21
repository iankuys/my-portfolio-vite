import { useState } from "react";
import volley from "../../data/space-hell-volley.json";

const { first, fps, frames } = volley;
const width = 960;
const height = 714;
const columns = 4;
const initialFrame = 815;

export default function VolleyFigure({ src }) {
  const [index, setIndex] = useState(initialFrame - first);
  const [tracks, setTracks] = useState(true);
  const { points, radius, spacing } = frames[index];
  const frame = first + index;
  const seconds = (frame / fps).toFixed(2);
  const history = frames.slice(0, index + 1);
  const description = "Frame " + frame + " at " + seconds + " seconds. Ring radius " +
    radius.toFixed(1) + " pixels. Two neighboring shots are " + spacing.toFixed(1) + " pixels apart.";

  return (
    <figure className="project-inline volley-figure mono">
      <div className="volley-readout">
        <span>Frame {frame}</span>
        <span>Radius {radius.toFixed(1)} px</span>
        <span>Spacing {spacing.toFixed(1)} px</span>
      </div>
      <svg
        role="img"
        aria-label={"Twelve red projectiles expanding in a ring. " + description}
        viewBox="0 0 960 714"
      >
        {/* One sheet keeps the recording and measurements in sync while scrubbing. */}
        <image
          href={src}
          x={-(index % columns) * width}
          y={-Math.floor(index / columns) * height}
          width={width * columns}
          height={height * Math.ceil(frames.length / columns)}
        />
        {tracks && (
          <g fill="none" strokeWidth="3">
            {points.map(([x, y], shot) => (
              <g key={shot} stroke={shot < 2 ? "#ffdc75" : "#86dfeb"}>
                <polyline
                  points={history.map((f) => f.points[shot].join(",")).join(" ")}
                  opacity="0.75"
                />
                <circle cx={x} cy={y} r="17" />
              </g>
            ))}
            <line
              x1={points[0][0]} y1={points[0][1]}
              x2={points[1][0]} y2={points[1][1]}
              stroke="#ffdc75" strokeWidth="4"
            />
          </g>
        )}
      </svg>
      <div className="volley-controls">
        <span>{seconds} s</span>
        <input
          aria-label="Recording frame"
          aria-valuetext={description}
          type="range"
          min={first}
          max={first + frames.length - 1}
          value={frame}
          onChange={(event) => setIndex(event.target.valueAsNumber - first)}
        />
        <label>
          <input
            type="checkbox"
            checked={tracks}
            onChange={(event) => setTracks(event.target.checked)}
          />
          Show tracks
        </label>
      </div>
      <figcaption>
        Drag the slider or use the arrow keys to step through the recording.
        The gold line connects the centers of the same two shots in every frame.
      </figcaption>
    </figure>
  );
}
