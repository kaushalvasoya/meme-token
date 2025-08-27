import { ethers } from "hardhat";
import { expect } from "chai";

describe("Presale", function () {
  it("should let user buy tokens", async () => {
    const [owner, buyer] = await ethers.getSigners();

    const MemeToken = await ethers.getContractFactory("MemeToken");
    const token = await MemeToken.deploy(ethers.parseEther("100000000"));

    const Presale = await ethers.getContractFactory("Presale");
    const presale = await Presale.deploy(
      await token.getAddress(),
      1000,
      Math.floor(Date.now() / 1000),
      Math.floor(Date.now() / 1000) + 86400,
      owner.address
    );

    await token.transfer(await presale.getAddress(), ethers.parseEther("1000"));

    await presale.connect(buyer).buy({ value: ethers.parseEther("1") });

    const balance = await token.balanceOf(buyer.address);
    expect(balance).to.equal(1000n);
  });
});
