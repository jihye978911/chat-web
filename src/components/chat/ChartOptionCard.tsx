import donut from '../../assets/charts/donut.svg';
import legendBrand from '../../assets/charts/legend-brand.svg';
import legendNeutral from '../../assets/charts/legend-neutral.svg';
import legendSubtle from '../../assets/charts/legend-subtle.svg';
import lineAverage from '../../assets/charts/line-average.svg';
import line from '../../assets/charts/line.svg';
import linePoint from '../../assets/charts/line-point.svg';
import pie from '../../assets/charts/pie.svg';
import type { ChartOption } from '../../data/mock';
import { Button } from '../Button/Button';
import styles from './ChartOptionCard.module.css';

const LEGEND_DOTS = [legendBrand, legendSubtle, legendNeutral];

/** Figma Line 차트 포인트 좌표 (Plot 기준, 7px 점의 좌상단) */
const LINE_POINTS: Array<[number, number]> = [
  [4.5, 68],
  [31.1, 56.73],
  [57.7, 44.56],
  [84.3, 33.88],
  [110.9, 18.45],
  [137.5, 4.5],
];

type ChartOptionCardProps = {
  option: ChartOption;
  onSelect: (option: ChartOption) => void;
};

/**
 * Figma: Chart Option Card (10:540) — Bar / Line / Pie / Donut.
 * 주 계열만 Foreground/Brand/Primary. 차트 그래픽은 Figma 목업 데이터를 그대로 재현한다.
 */
export function ChartOptionCard({ option, onSelect }: ChartOptionCardProps) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h3 className={`${styles.title} t-body`}>{option.title}</h3>
        <p className={`${styles.subtitle} t-caption`}>{option.subtitle}</p>
      </header>

      <div className={styles.chart} data-type={option.type} aria-hidden="true">
        {option.type === 'bar' && <BarChart bars={option.bars} />}
        {option.type === 'line' && <LineChart axis={option.axis} />}
        {(option.type === 'pie' || option.type === 'donut') && (
          <>
            <img src={option.type === 'pie' ? pie : donut} alt="" width={64} height={64} className={styles.pie} />
            <ul className={styles.legend}>
              {option.legend.map((item, i) => (
                <li key={item} className="t-caption">
                  <img src={LEGEND_DOTS[i]} alt="" width={7} height={7} />
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <Button variant="secondary" fullWidth onClick={() => onSelect(option)}>
        이 그래프로 만들기
      </Button>
    </article>
  );
}

function BarChart({ bars }: { bars: Array<{ label: string; height: number; highlight?: boolean }> }) {
  return (
    <>
      {bars.map((bar) => (
        <div key={bar.label} className={styles.barCol}>
          <span className={bar.highlight ? styles.barHighlight : styles.bar} style={{ height: bar.height }} />
          <span className={`${styles.axisLabel} t-caption`}>{bar.label}</span>
        </div>
      ))}
    </>
  );
}

function LineChart({ axis }: { axis: [string, string] }) {
  return (
    <>
      <div className={styles.plot}>
        <span className={styles.grid} style={{ top: 0 }} />
        <span className={styles.grid} style={{ top: 43.5 }} />
        <span className={styles.grid} style={{ top: 86 }} />
        <img src={lineAverage} alt="" className={styles.average} />
        <img src={line} alt="" className={styles.line} />
        {LINE_POINTS.map(([x, y]) => (
          <img key={x} src={linePoint} alt="" width={7} height={7} className={styles.point} style={{ left: x, top: y }} />
        ))}
      </div>
      <div className={`${styles.axis} t-caption`}>
        <span className={styles.axisLabel}>{axis[0]}</span>
        <span className={styles.axisValue}>{axis[1]}</span>
      </div>
    </>
  );
}
