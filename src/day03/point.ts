export class Point {
    // fields
    private x: number;
    private y: number;

    // constructor
    public constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    // getters
    public getX = () => this.x;
    public getY = () => this.y;

    //methods
    public distanceTo = (p2: Point): number =>
        Math.sqrt(Math.pow(p2.x - this.x, 2) + Math.pow(p2.y - this.y, 2));

    public vectorTo = (p: Point): Point => new Point(this.x - p.x, this.y - p.y);

    public modul = (): number =>
        Math.sqrt(Math.pow(this.x, 2) + Math.pow(this.y, 2));

    public rotate90 = (): Point => {
        const x: number = -this.y;
        const y: number = this.x;
        return new Point(x, y);
    };

    public sum = (p: Point): Point => new Point(this.x + p.x, this.y + p.y);
    public subtract = (p: Point): Point => new Point(this.x - p.x, this.y - p.y);

    public divideNumber = (n: number): Point => new Point(this.x / n, this.y / n);
    public multNumber = (n: number): Point => new Point(this.x * n, this.y * n);

    public normalize = (): Point => this.divideNumber(this.modul());

    public perpDir = (p: Point): Point => this.vectorTo(p).rotate90();

    public print = (): void =>
        console.log("{x: ", this.x, ", y: ", this.y, "}\n");
}
