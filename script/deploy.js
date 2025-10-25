const { ethers } = require("hardhat");

async function main() {   
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with:", deployer.address);

  const MyToken = await ethers.getContractFactory("MyToken");
  const initialSupply = ethers.parseUnits("1000000", 18); // ethers v6+
  const token = await MyToken.deploy(initialSupply);

//   await token.deployed();
 console.log("MyToken deployed to:", token.target); // <-- use .target in ethers v6}
}
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
