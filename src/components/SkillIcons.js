import { SiHtml5, SiCss, SiJavascript, SiReact,SiVercel, SiRender, SiTailwindcss, SiBootstrap, SiC, SiNodedotjs, SiMysql, SiMongodb, SiGit, SiGithub } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TbApi } from 'react-icons/tb'
import { FaComments, FaUsers, FaArrowsRotate ,FaLightbulb} from 'react-icons/fa6'

// skill name (as written in data.js) -> [icon, brand colour]
export const skillIcons = {
  'HTML': [SiHtml5, '#E34F26'],
  'CSS': [SiCss, '#8B5CF6'],
  'JavaScript': [SiJavascript, '#F7DF1E'],
  'React': [SiReact, '#61DAFB'],
  'API handling': [TbApi, '#A3E635'],
  'Tailwind CSS': [SiTailwindcss, '#06B6D4'],
  'Bootstrap': [SiBootstrap, '#9461FB'],
  'Basic C': [SiC, '#A8B9CC'],
  'Node.js': [SiNodedotjs, '#5FA04E'],
  'MySQL': [SiMysql, '#5B9BC4'],
  'MongoDB': [SiMongodb, '#47A248'],
  'Git': [SiGit, '#F05032'],
  'GitHub': [SiGithub, 'currentColor'],
  'VS Code': [VscVscode, '#3B9EE8'],
  'Communication': [FaComments, '#A3E635'],
  'Teamwork': [FaUsers, '#2DD4BF'],
  'Adaptability': [FaArrowsRotate, '#FBBF24'],
    'Vercel': [SiVercel, 'currentColor'],
  'Render': [SiRender, '#46E3B7'],
    'Inquisitive': [FaLightbulb, '#FACC15'],
}
