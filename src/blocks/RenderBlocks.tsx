import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { PLPGridBlock } from '@/blocks/PLPGrid/Component'
import { toKebabCase } from '@/utilities/toKebabCase'
import React, { Fragment } from 'react'

type RenderableBlock = {
  blockName?: string | null
  blockType?: string
}

const blockComponents = {
 
  mediaBlock: MediaBlock,
  plpGrid: PLPGridBlock,
}

const hasBlockComponent = (blockType: string): blockType is keyof typeof blockComponents =>
  blockType in blockComponents

export const RenderBlocks: React.FC<{
  blocks: RenderableBlock[]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockName, blockType } = block

          if (blockType && hasBlockComponent(blockType)) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div key={index}>
                  {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
                  {/* @ts-ignore - weird type mismatch here */}
                  <Block id={toKebabCase(blockName!)} {...block} />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
