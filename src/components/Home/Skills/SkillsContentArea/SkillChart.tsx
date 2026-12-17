'use client';

import Chart from 'react-apexcharts';
import { useMediaQuery } from 'react-responsive';
import { useEffect, useState } from 'react';

/* ApexCharts 는 SVG 속성에 넣을 색상 문자열을 요구하므로,
   globals.css 의 시맨틱 토큰 값을 읽어 테마와 같은 색을 쓴다. */
const fallbackColors = {
  primary: '#3B82F6',
  label: '#64748B',
  grid: '#E2E8F0',
};

export default function SkillChart() {
  const [mounted, setMounted] = useState(false);
  const [chartColors, setChartColors] = useState(fallbackColors);
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  useEffect(() => {
    const rootStyle = getComputedStyle(document.documentElement);
    const readToken = (token: string, fallback: string) => {
      const value = rootStyle.getPropertyValue(token).trim();
      return value ? `hsl(${value})` : fallback;
    };

    setChartColors({
      primary: readToken('--primary', fallbackColors.primary),
      label: readToken('--muted-foreground', fallbackColors.label),
      grid: readToken('--border', fallbackColors.grid),
    });
    setMounted(true);
  }, []);

  const chartOption = {
    chart: {
      toolbar: {
        show: false,
      },
      parentHeightOffset: 0,
    },
    plotOptions: {
      bar: {
        borderRadius: 8,
        horizontal: isMobile,
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: isMobile ? '12px' : '16px',
        fontWeight: 'bold',
      },
    },
    xaxis: {
      labels: {
        style: {
          fontSize: isMobile ? '10px' : '14px',
          fontWeight: '600',
          colors: chartColors.label,
        },
      },
      categories: ['JS', 'TS', 'React.js', 'Next.js', 'SQL', 'PHP'],
    },
    yaxis: {
      labels: {
        style: {
          fontSize: isMobile ? '12px' : '14px',
          fontWeight: '600',
          colors: chartColors.label,
        },
      },
    },
    colors: [chartColors.primary],
    tooltip: {
      enabled: false,
    },
    grid: {
      borderColor: chartColors.grid,
      strokeDashArray: 4,
    },
  };

  if (!mounted) {
    return (
      <div className="w-full h-[450px] bg-muted/50 animate-pulse rounded-2xl flex items-center justify-center text-muted-foreground">
        Loading chart...
      </div>
    );
  }

  return (
    <div className="w-full bg-card text-card-foreground p-2 md:p-6 rounded-2xl border border-border shadow-sm flex justify-center items-center">
      <div className="w-full max-w-4xl">
        <Chart
          type="bar"
          height={isMobile ? 400 : 450}
          width="100%"
          series={[
            {
              name: 'Skill Level',
              data: [90, 90, 85, 80, 30, 15],
            },
          ]}
          options={chartOption}
        />
      </div>
    </div>
  );
}
