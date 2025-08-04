import { DataSource } from "typeorm";
import { Cluster } from "./entity/cluster";
import { Repository } from "./entity/repository";

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: "sqlite.db",
  synchronize: true,
  logging: true,
  entities: [Cluster, Repository],
  subscribers: [],
  migrations: [],
});

export const ClusterRepository = AppDataSource.getRepository(Cluster);
export const RepositoryRepository = AppDataSource.getRepository(Repository);

export default AppDataSource;
