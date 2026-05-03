import { network } from "hardhat";

async function main() {
  const { ethers } = await network.create();
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contract with account:", deployer.address);

  const MyTokenFactory = await ethers.getContractFactory("MyToken", deployer);
  const initialSupply = ethers.parseEther("1000000");
  const myToken = await MyTokenFactory.deploy(initialSupply);
  await myToken.waitForDeployment();

  console.log("MyToken deployed to:", await myToken.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
