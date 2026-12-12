execute if score reward bac_settings matches 1 run give @s minecraft:dragon_head 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"block.minecraft.dragon_head"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:diamond 32
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +32 ","extra":[{"text":"物品.minecraft.钻石"}]}
execute if score exp bac_settings matches 1 run xp add @s 200
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +200 ","extra":[{"text":"经验"}]}
scoreboard players add @s bac_advancements 1

execute if score trophy bac_settings matches 1 run function bc_rewards:trophy/end/ring_of_the_end