import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const MemeToken = await ethers.getContractFactory("MemeToken");
  const token = await MemeToken.deploy(ethers.parseEther("100000000"));
  await token.waitForDeployment();
  console.log("Token deployed at:", await token.getAddress());

  const Presale = await ethers.getContractFactory("Presale");
  const presale = await Presale.deploy(
    await token.getAddress(),
    1000, // 1 ETH = 1000 MEME
    Math.floor(Date.now() / 1000),
    Math.floor(Date.now() / 1000) + 86400 * 30,
    deployer.address
  );
  await presale.waitForDeployment();
  console.log("Presale deployed at:", await presale.getAddress());

  await token.transfer(await presale.getAddress(), ethers.parseEther("50000000"));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
