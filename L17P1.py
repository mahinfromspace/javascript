import random


def make_random_list(num, lower_bound, upper_bound):

    rng = random.Random()
    random_num = 0
    result = []
    for i in range(num):
        while (random_num not in result):
            random_num = rng.randrange(lower_bound, upper_bound)
    return result


print(make_random_list(5, 1, 13))
