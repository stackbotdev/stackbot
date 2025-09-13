import { monotonicFactory } from "ulid";

const _ulid = monotonicFactory();

export default function ulid(size?: number) {
  if (size) {
    return _ulid().slice(0, size).toLowerCase();
  }

  return _ulid().toLowerCase();
}
