import { createWorkDir, deleteWorkDir } from "../../src/workDir/index.ts";

createWorkDir().then((dir) => {
  console.log("Created work dir:", dir);

  setTimeout(() => {
    deleteWorkDir(dir).then(() => {
      console.log("Deleted work dir");
    });
  }, 5000);
});
