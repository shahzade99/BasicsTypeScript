console.log('To make changes in the current repo via new branch');

/**
 * Clone the url: git clone repoURL
 * get inside the folder where changes necessary: cd FolderName  
 * see current branch: git branch --show-master
 * see if any untracked file, if yes --cache it: git status
 * create new branch git branch branchName
 * to rename: git branch -m oldBranchName newBranchName
 * to switch: git branch newBranchName
 * Now, make changes INSIDE the folder 
 * git add, commit and push to newBranch: git push -u origin NewBranch
 * then create pull request for newBranch master v/s v77
 * then approve and submit the pull request.   
 */