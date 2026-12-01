/** The three pale shapes inside the mark, in the coordinates of its centreline. */
export function MarkTints({ scale, dx, dy }: { scale: number; dx: number; dy: number }) {
  return (
    <g className="line-tints" transform={`translate(${dx} ${dy}) scale(${scale})`}>
      <path
        fill="#88c13d"
        d="M276 405C276 340 320 270 400 237C450 210 515 200 560 203C640 208 712 246 765 287C700 290 650 312 617 342C560 392 530 440 490 475C455 502 420 514 385 514C320 514 276 465 276 405Z"
      />
      <path
        fill="#f04646"
        d="M747 415C747 360 790 330 830 336C885 346 942 420 942 510C942 590 912 648 880 668C850 686 815 692 790 700C822 665 840 635 840 595C840 560 826 535 800 515C770 492 747 455 747 415Z"
      />
      <path
        fill="#0097b8"
        d="M472 655C472 630 495 610 530 610C555 610 580 614 597 613C632 642 662 705 665 790C630 765 590 745 550 728C500 706 472 686 472 655Z"
      />
    </g>
  );
}
