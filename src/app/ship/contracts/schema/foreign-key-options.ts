export default interface ForeignKeyOptions {
  table: string,
  columnName: string,
  foreignTable: string,
  foreignColumnName: string,
  cascadeOnDelete?: boolean,
  cascadeOnUpdate?: boolean,
  setNullOnDelete?: boolean,
}