import { describe, expect, it } from "vitest";
import { Cl } from "@stacks/transactions";

const accounts = simnet.getAccounts();
const addr = accounts.get("wallet_1")!;

/*
  The test below is an example. To learn more, read the testing documentation here:
  https://docs.hiro.so/stacks/clarinet-js-sdk
*/

describe("reputation-market basic API", () => {
  it("simnet is initialized", () => {
    expect(simnet.blockHeight).toBeDefined();
  });

  it("get-version returns VERSION = u1", () => {
    const { result } = simnet.callReadOnlyFn(
      "reputation-market",
      "get-version",
      [],
      addr
    );
    expect(result).toBeUint(1);
  });

  it("ping returns ok true", () => {
    const { result } = simnet.callPublicFn(
      "reputation-market",
      "ping",
      [],
      addr
    );
    expect(result).toBeOk(Cl.bool(true));
  });
});
