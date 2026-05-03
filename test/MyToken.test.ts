import { expect } from "chai";
import { network } from "hardhat";

describe("MyToken", function () {
  it("Should deploy with correct initial supply", async function () {
    const { ethers } = await network.create();
    const [deployer] = await ethers.getSigners();
    const MyTokenFactory = await ethers.getContractFactory("MyToken", deployer);
    const myToken = await MyTokenFactory.deploy(ethers.parseEther("1000000"));
    await myToken.waitForDeployment();

    const initialSupply = ethers.parseEther("1000000");
    expect(await myToken.balanceOf(deployer.address)).to.equal(initialSupply);
  });

  it("Should transfer tokens between accounts", async function () {
    const { ethers } = await network.create();
    const [deployer, addr1] = await ethers.getSigners();
    const MyTokenFactory = await ethers.getContractFactory("MyToken", deployer);
    const myToken = await MyTokenFactory.deploy(ethers.parseEther("1000000"));
    await myToken.waitForDeployment();

    const transferAmount = ethers.parseEther("1000");
    await myToken.transfer(addr1.address, transferAmount);
    expect(await myToken.balanceOf(addr1.address)).to.equal(transferAmount);
  });

  it("Should fail when transferring more tokens than available balance", async function () {
    const { ethers } = await network.create();
    const [deployer, addr1] = await ethers.getSigners();
    const MyTokenFactory = await ethers.getContractFactory("MyToken", deployer);
    const myToken = await MyTokenFactory.deploy(ethers.parseEther("1000000"));
    await myToken.waitForDeployment();

    const excessiveAmount = ethers.parseEther("1000001");
    await expect(myToken.transfer(addr1.address, excessiveAmount)).to.be.revertedWithCustomError(myToken, "ERC20InsufficientBalance");
  });

  it("Should allow owner to mint new tokens", async function () {
    const { ethers } = await network.create();
    const [deployer, addr1] = await ethers.getSigners();
    const MyTokenFactory = await ethers.getContractFactory("MyToken", deployer);
    const myToken = await MyTokenFactory.deploy(ethers.parseEther("1000000"));
    await myToken.waitForDeployment();

    const mintAmount = ethers.parseEther("5000");
    await myToken.mint(addr1.address, mintAmount);
    expect(await myToken.balanceOf(addr1.address)).to.equal(mintAmount);
  });

  it("Should not allow non-owner to mint tokens", async function () {
    const { ethers } = await network.create();
    const [deployer, addr1] = await ethers.getSigners();
    const MyTokenFactory = await ethers.getContractFactory("MyToken", deployer);
    const myToken = await MyTokenFactory.deploy(ethers.parseEther("1000000"));
    await myToken.waitForDeployment();

    const mintAmount = ethers.parseEther("5000");
    await expect(myToken.connect(addr1).mint(addr1.address, mintAmount)).to.be.revertedWithCustomError(myToken, "OwnableUnauthorizedAccount");
  });
});
