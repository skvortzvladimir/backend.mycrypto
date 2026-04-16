export default interface PortoBaseParentInterface<T> {
  new(...args: any[]): T;
  
  className(): string;
}