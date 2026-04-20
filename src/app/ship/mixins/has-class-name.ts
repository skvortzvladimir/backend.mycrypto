export default abstract class HasClassName {
  public static className(): string {
    return this.name;
  }
}