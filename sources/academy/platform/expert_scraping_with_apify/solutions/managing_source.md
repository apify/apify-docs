---
title: "Solution: Managing source code"
description: View in-depth answers for all three of the quiz questions that were provided in the corresponding lesson about managing source code.
sidebar_position: 2
sidebar_label: II - Managing source
slug: /expert-scraping-with-apify/solutions/managing-source
pagination: true
---

**View in-depth answers for all three of the quiz questions that were provided in the corresponding lesson about managing source code.**

---

In the lesson corresponding to this solution, we discussed an extremely important topic: source code management. Though we solved the task right in the lesson, we've still included the quiz answers here.

## Quiz answers {#quiz-answers}

**Q: Do you have to rebuild an Actor each time the source code is changed?**

**A:** Yes. It needs to be built into an image, saved in a registry, and later on run in a container. If the Actor builds from a Git repository with automatic builds on, Apify starts the build for you on every push.

**Q: In Git, what is the difference between pushing changes and making a pull request?**

**A:** Pushing changes to the remote branch based on the content on the local branch. The pushing of code changes is usually made to a branch parallel to the one you want to eventually push it to.

When creating a pull request, the code is meant to be reviewed, or at least pass all the test suites before being merged into the target branch.

**Q: Based on your knowledge and experience, is the `apify push` command worth using (in your opinion)?**

**A:** The `apify push` command can sometimes be useful when testing ideas; however, it's better to keep the code in a Git repository, be it on GitHub, GitLab, or Bitbucket, rather than directly pushing to the platform.

Once an Actor builds from a Git repository, deploy changes with `git push`. The `apify push` command refuses to push to such an Actor unless you confirm or pass `--force`, and doing so disconnects the Actor from the repository.
