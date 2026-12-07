import React from 'react';
import OriginalDocRootLayout from '@theme-original/DocRoot/Layout';
import ProjectHeader from '@site/src/components/ProjectHeader';

/**
 * 在文档页（= 项目阅读器）的侧边栏 + 正文之上加一条项目横幅。
 *
 * 这是「包装式」swizzle：内部仍然用原始布局，只在外面多包一层，
 * 升级 Docusaurus 时这里几乎不需要改。
 */
export default function DocRootLayout(props: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <>
      <ProjectHeader />
      <OriginalDocRootLayout {...props} />
    </>
  );
}
