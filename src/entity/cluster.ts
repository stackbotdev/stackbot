import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export type ClusterProvider = "hetzner";

@Entity()
export class Cluster {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ enum: ["hetzner"] })
  provider: ClusterProvider;

  @Column()
  apiKey: string;

  @Column()
  controlPlaneInstanceType: string;
}
