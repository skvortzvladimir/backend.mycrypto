import appConfig from "../../../configs/app-config.js";

export default class Storage {
  public static publicPath() {
    return this.path(appConfig.publicStoragePath);
  }
  
  public static logPath() {
    return this.path(appConfig.logStoragePath);
  }
  
  public static path(storagePath: string) {
    return `${appConfig.root}/${storagePath}`;
  }
};