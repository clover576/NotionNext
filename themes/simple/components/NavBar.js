import { MenuList } from './MenuList'

/**
 * 菜单导航（站内搜索已关闭，2026-12-24 瘦身）
 * @param {*} props
 * @returns
 */
export default function NavBar(props) {
  return (
    <nav className='w-full bg-white md:pt-0  relative z-20 shadow border-t border-gray-100 dark:border-hexo-black-gray dark:bg-black'>
      <div
        id='nav-bar-inner'
        className='h-12 mx-auto max-w-9/10 justify-between items-center text-sm md:text-md md:justify-start'>
        <div className='h-full w-full float-left text-center md:text-left flex flex-wrap items-stretch md:justify-start md:items-start space-x-4'>
          <MenuList {...props} />
        </div>
      </div>
    </nav>
  )
}
