Method1: Preferred, creating new branch within the repo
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



 Method2: Not common worktree, as it will create replica to data during branch worktree creation

/**
 * git clone repoURL if completely new Folder else next step
 * git switch master
 * git status // to check no untracked files
 * git workstree add -b v78 ../BasicsTypeScript-v78 master // 1.new branch; 2. new folder; 3. copy data from master branch
 * cd ../BasicsTypeScript-v78
 * git branch --show-content // branch pointing to v78
 * now make changes, git add commit, push to v78 (git push -u origin v78), 
 * create PR, approve and merge
 * 
 * 
 */